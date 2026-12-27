export type {
  BookChapterId,
  BookChapterMeta,
  BranchId,
  ExtraPortionOption,
  ExtraTopping,
  KnownBranchId,
  MenuBadge,
  MenuCategory,
  MenuItem,
  TableBuilderTab,
} from "@/data/toss_cafe_master_menu_data_73_menu_18_extras";

export interface Branch {
  id: string; // "tanray" | "siantan" | "pinyuh" | "ketapang" | string
  name: string; // e.g., "TOSS Tanray"
  address: string;
  whatsappNumber: string; // Internasional tanpa '+', misal "62812xxxxxxx"
  hoursWeekday: string;
  hoursWeekend: string;
  facilities: string[];
  instagramHandle?: string;
}

export interface Seat3DSelection {
  zone: "Indoor Full AC / WFC" | "Meja Keluarga & Grup Besar" | "Kids Corner";
  tableCode: string; // e.g., "#W4"
  capacityLabel: string; // e.g., "2–4 Orang"
}

// ---- Tipe pendukung store ----

export interface CartItem {
  lineId: string; // unik per kombinasi menu + varian + extras + catatan
  menuId: string;
  name: string;
  qty: number;
  unitPrice: number; // sudah termasuk extras
  variant?: string;
  extras?: string[];
  note?: string;
}

export interface BookingDraft {
  customerName: string;
  dateLabel: string;
  timeSlot: string;
  guests: number;
}
