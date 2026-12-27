import { create } from "zustand";
import { BRANCHES, DEFAULT_BRANCH_ID, getBranchById } from "@/data/branches";
import {
  EXTRAS,
  MENU_ITEMS,
  formatRupiahShort,
  getMenuItemById,
  isAvailableAtBranch,
  isSoldOutAtBranch,
} from "@/data/menu";
import { buildTossWhatsAppUrl } from "@/lib/whatsapp";
import type { MenuGroupId } from "@/lib/menuGroups";
import type {
  BookingDraft,
  Branch,
  CartItem,
  MenuItem,
  Seat3DSelection,
} from "@/types/toss";

export type ActiveModal =
  | { kind: "branch" }
  | { kind: "seat" }
  | { kind: "summary" }
  | { kind: "dish"; menuId: string };

export interface AddToCartInput {
  menuId: string;
  qty?: number;
  variant?: string;
  extraIds?: string[];
  note?: string;
}

export interface TossState {
  selectedBranchId: string;
  cart: CartItem[];
  bookingDraft: BookingDraft;
  seat3D?: Seat3DSelection;
  /** Nama item yang dihapus otomatis saat ganti cabang (untuk notifikasi ringan). */
  branchSwitchNotice: string[];
  /** Tab aktif di "Atur Mejamu Sendiri" (dikontrol juga oleh CravingStrip). */
  tableGroup: MenuGroupId;
  activeModal: ActiveModal | null;

  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  setTableGroup: (group: MenuGroupId) => void;
  addExtraToCart: (extraId: string, price?: number) => boolean;
  setBranch: (branchId: string) => void;
  dismissBranchNotice: () => void;
  addToCart: (input: AddToCartInput) => boolean;
  setQty: (lineId: string, qty: number) => void;
  removeFromCart: (lineId: string) => void;
  clearCart: () => void;
  updateBooking: (patch: Partial<BookingDraft>) => void;
  setSeat3D: (seat: Seat3DSelection | undefined) => void;
  resetBooking: () => void;
}

const EMPTY_BOOKING: BookingDraft = {
  customerName: "",
  dateLabel: "",
  timeSlot: "",
  guests: 2,
};

const MAX_QTY = 99;
const EXTRA_PREFIX = "extra:";

/** lineId untuk item menu polos (tanpa extras/catatan) — dipakai stepper +/-. */
export const lineIdFor = (menuId: string, variant?: string) =>
  [menuId, variant ?? "", "", ""].join("|");

function orderableAt(item: MenuItem, branchId: string): boolean {
  return isAvailableAtBranch(item, branchId) && !isSoldOutAtBranch(item, branchId);
}

export const useTossStore = create<TossState>((set, get) => ({
  selectedBranchId: DEFAULT_BRANCH_ID,
  cart: [],
  bookingDraft: { ...EMPTY_BOOKING },
  seat3D: undefined,
  branchSwitchNotice: [],
  tableGroup: "roti",
  activeModal: null,

  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),

  setTableGroup: (group) => set({ tableGroup: group }),

  addExtraToCart: (extraId, price) => {
    const extra = EXTRAS.find((e) => e.id === extraId);
    if (!extra) return false;
    const matchedOption =
      price !== undefined
        ? extra.portionOptions?.find((opt) => opt.price === price)
        : undefined;
    const unit = matchedOption ? matchedOption.price : extra.price;
    const lineId = `${EXTRA_PREFIX}${extra.id}:${unit}`;
    const name = extra.portionOptions?.length
      ? `${extra.name} (${formatRupiahShort(unit)})`
      : extra.name;
    set((s) => {
      const existing = s.cart.find((l) => l.lineId === lineId);
      return {
        cart: existing
          ? s.cart.map((l) =>
              l.lineId === lineId ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l,
            )
          : [
              ...s.cart,
              { lineId, menuId: `${EXTRA_PREFIX}${extra.id}`, name, qty: 1, unitPrice: unit },
            ],
      };
    });
    return true;
  },

  // Ganti cabang: filter menu eksklusif + status HABIS; buang item keranjang
  // yang tidak bisa dipesan di cabang baru lalu beri notifikasi.
  setBranch: (branchId) => {
    if (!getBranchById(branchId)) return;
    const { cart } = get();
    const kept: CartItem[] = [];
    const removed: string[] = [];
    for (const line of cart) {
      if (line.menuId.startsWith(EXTRA_PREFIX)) {
        kept.push(line); // Extras berlaku di semua cabang
        continue;
      }
      const item = getMenuItemById(line.menuId);
      if (item && orderableAt(item, branchId)) kept.push(line);
      else removed.push(line.name);
    }
    const changed = branchId !== get().selectedBranchId;
    set({
      selectedBranchId: branchId,
      cart: kept,
      branchSwitchNotice: removed,
      // Denah meja milik satu cabang — reset saat pindah cabang.
      ...(changed ? { seat3D: undefined } : {}),
    });
  },

  dismissBranchNotice: () => set({ branchSwitchNotice: [] }),

  addToCart: ({ menuId, qty = 1, variant, extraIds = [], note }) => {
    const { selectedBranchId, cart } = get();
    const item = getMenuItemById(menuId);
    if (!item || !orderableAt(item, selectedBranchId)) return false;
    if (item.variants?.length && (!variant || !item.variants.includes(variant))) {
      return false; // varian wajib dipilih untuk item bervarian
    }
    // extraIds: "id" atau "id@harga" untuk extra berpilihan porsi (Pangsit Goreng).
    const extras = extraIds
      .map((raw) => {
        const [id, p] = raw.split("@");
        const e = EXTRAS.find((x) => x.id === id);
        if (!e) return undefined;
        const want = p ? Number(p) : e.price;
        const matchedOption = e.portionOptions?.find((opt) => opt.price === want);
        const price = matchedOption ? matchedOption.price : e.price;
        const name = e.portionOptions?.length
          ? `${e.name} (${formatRupiahShort(price)})`
          : e.name;
        return { id: `${e.id}@${price}`, name, price };
      })
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const cleanNote = note?.trim() || undefined;
    const unitPrice = item.price + extras.reduce((s, e) => s + e.price, 0);
    const lineId = [item.id, variant ?? "", extras.map((e) => e.id).sort().join("+"), cleanNote ?? ""].join("|");
    const addQty = Math.max(1, Math.floor(qty));

    const existing = cart.find((l) => l.lineId === lineId);
    set({
      cart: existing
        ? cart.map((l) =>
            l.lineId === lineId ? { ...l, qty: Math.min(MAX_QTY, l.qty + addQty) } : l,
          )
        : [
            ...cart,
            {
              lineId,
              menuId: item.id,
              name: item.name,
              qty: Math.min(MAX_QTY, addQty),
              unitPrice,
              variant,
              extras: extras.length ? extras.map((e) => e.name) : undefined,
              note: cleanNote,
            },
          ],
    });
    return true;
  },

  setQty: (lineId, qty) =>
    set((s) => ({
      cart:
        qty <= 0
          ? s.cart.filter((l) => l.lineId !== lineId)
          : s.cart.map((l) =>
              l.lineId === lineId ? { ...l, qty: Math.min(MAX_QTY, Math.floor(qty)) } : l,
            ),
    })),

  removeFromCart: (lineId) =>
    set((s) => ({ cart: s.cart.filter((l) => l.lineId !== lineId) })),

  clearCart: () => set({ cart: [] }),

  updateBooking: (patch) =>
    set((s) => ({
      bookingDraft: {
        ...s.bookingDraft,
        ...patch,
        guests: Math.min(50, Math.max(1, Math.floor(patch.guests ?? s.bookingDraft.guests))),
      },
    })),

  setSeat3D: (seat) => set({ seat3D: seat }),

  resetBooking: () =>
    set({ bookingDraft: { ...EMPTY_BOOKING }, seat3D: undefined, cart: [] }),
}));

// ── Selector & helper turunan (satu sumber untuk semua seksi) ──

export const selectBranch = (s: TossState): Branch =>
  getBranchById(s.selectedBranchId) ?? BRANCHES[0];

export const selectCartCount = (s: TossState): number =>
  s.cart.reduce((n, l) => n + l.qty, 0);

export const selectCartTotal = (s: TossState): number =>
  s.cart.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

/** Menu yang tampil di cabang terpilih, lengkap dengan flag HABIS. */
export function getVisibleMenu(
  branchId: string,
): Array<MenuItem & { soldOut: boolean }> {
  return MENU_ITEMS.filter((i) => isAvailableAtBranch(i, branchId)).map((i) => ({
    ...i,
    soldOut: isSoldOutAtBranch(i, branchId),
  }));
}

/** URL WhatsApp live dari state saat ini (booking + keranjang + kursi 3D). */
export const selectWhatsAppUrl = (s: TossState): string =>
  buildTossWhatsAppUrl({
    branch: selectBranch(s),
    customerName: s.bookingDraft.customerName,
    dateLabel: s.bookingDraft.dateLabel || "-",
    timeSlot: s.bookingDraft.timeSlot || "-",
    guests: s.bookingDraft.guests,
    seat3D: s.seat3D,
    cartItems: s.cart,
  });

/** Kolom wajib sebelum pesan dikirim ke WhatsApp. */
export function bookingIssues(d: BookingDraft): string[] {
  const issues: string[] = [];
  if (!d.customerName.trim()) issues.push("Isi nama kamu");
  if (!d.dateLabel) issues.push("Pilih tanggal");
  if (!d.timeSlot) issues.push("Pilih jam");
  return issues;
}
