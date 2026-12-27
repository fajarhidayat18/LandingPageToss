"use client";

import { Info, MessageSquare, Minus, Plus, Sparkles, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useRef } from "react";
import { BranchPill } from "@/components/layout/BranchPill";
import { MenuBadgePill, SoldOutPill } from "@/components/ui/MenuBadges";
import {
  EXTRAS,
  MENU_ITEMS,
  formatRupiahShort,
  getDrinkBarLineup,
  getExtraPortionOptions,
} from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CATEGORY_DISPLAY_ID } from "@/lib/menuDisplay";
import { MENU_GROUPS } from "@/lib/menuGroups";
import {
  getVisibleMenu,
  lineIdFor,
  selectBranch,
  selectCartCount,
  selectCartTotal,
  useTossStore,
} from "@/store/useTossStore";
import type { CartItem, MenuItem } from "@/types/toss";

type Row = MenuItem & { soldOut: boolean };

const ORDERED_EXTRAS = [...EXTRAS].sort(
  (a, b) => Number(Boolean(b.isQuickAdd)) - Number(Boolean(a.isQuickAdd)),
);

const QUICK_DRINKS = getDrinkBarLineup().slice(0, 4);

function imageForLine(line: CartItem): string {
  const item = MENU_ITEMS.find((i) => i.id === line.menuId);
  return item?.imageUrl ?? "/menus/singkong goreng.png";
}

/** Koordinat piring dinamis (1–6 piring) di atas meja kayu bundar ala video 00:11–00:16. */
function platePosition(index: number, total: number): { left: string; top: string; sizeCls: string } {
  if (total === 1) {
    return { left: "50%", top: "50%", sizeCls: "size-28 md:size-36" };
  }
  if (total === 2) {
    const xs = [32, 68];
    return { left: `${xs[index]}%`, top: "50%", sizeCls: "size-24 md:size-32" };
  }
  const radius = total <= 4 ? 27 : 31;
  const startOffset = total === 3 ? -90 : -135;
  const angle = ((startOffset + index * (360 / total)) * Math.PI) / 180;
  const sizeCls =
    total <= 4 ? "size-20 sm:size-24 md:size-28" : "size-16 sm:size-20 md:size-24";
  return {
    left: `${Number((50 + radius * Math.cos(angle)).toFixed(2))}%`,
    top: `${Number((50 + radius * Math.sin(angle)).toFixed(2))}%`,
    sizeCls,
  };
}

/* ───────────── Kontrol Tambah Menu (Radius wajib 8px / rounded-lg) ───────────── */
function AddControl({ item }: { item: Row }) {
  const cart = useTossStore((s) => s.cart);
  const addToCart = useTossStore((s) => s.addToCart);
  const setQty = useTossStore((s) => s.setQty);
  const openModal = useTossStore((s) => s.openModal);

  if (item.soldOut) return <SoldOutPill />;

  if (item.variants?.length) {
    return (
      <button
        type="button"
        onClick={() => openModal({ kind: "dish", menuId: item.id })}
        aria-label={`Pilih varian ${item.name}`}
        className="inline-flex h-8 items-center gap-1 rounded-lg bg-accent-primary px-3 font-label text-label-sm text-surface-light transition-colors hover:bg-accent-hover"
      >
        <Plus className="size-3.5" aria-hidden /> Pilih
      </button>
    );
  }

  const lineId = lineIdFor(item.id);
  const qty = cart.find((l) => l.lineId === lineId)?.qty ?? 0;

  if (qty === 0) {
    return (
      <button
        type="button"
        aria-label={`Tambah ${item.name}`}
        onClick={() => addToCart({ menuId: item.id })}
        className="inline-flex size-8 items-center justify-center rounded-lg bg-accent-primary text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        aria-label={`Kurangi ${item.name}`}
        onClick={() => setQty(lineId, qty - 1)}
        className="inline-flex size-8 items-center justify-center rounded-lg border border-border-default bg-surface-light text-accent-primary transition-colors hover:bg-accent-soft"
      >
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span
        aria-live="polite"
        className="min-w-5 text-center font-label text-label-lg tabular-nums text-text-primary"
      >
        {qty}
      </span>
      <button
        type="button"
        aria-label={`Tambah ${item.name}`}
        onClick={() => addToCart({ menuId: item.id })}
        className="inline-flex size-8 items-center justify-center rounded-lg bg-accent-primary text-surface-light transition-colors hover:bg-accent-hover"
      >
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}

/* ───────────── Kolom Kiri: Meja Kayu Hidup dengan Piring Foto Asli (00:11–00:16) ───────────── */
function VisualTableCard() {
  const cart = useTossStore((s) => s.cart);
  const count = useTossStore(selectCartCount);
  const seat = useTossStore((s) => s.seat3D);
  const addToCart = useTossStore((s) => s.addToCart);
  const openModal = useTossStore((s) => s.openModal);
  const reduced = usePrefersReducedMotion();

  const shown = cart.slice(0, 6);
  const extraCount = Math.max(0, cart.length - 6);
  const summaryNames = cart.map((l) => `${l.qty}× ${l.name}`).join(", ");

  const fillRecommendedCombo = () => {
    addToCart({ menuId: "robak-rendang-cheese" });
    addToCart({ menuId: "toss-cassava" });
    addToCart({ menuId: "iced-biscoff-coffee" });
  };

  return (
    <div className="flex flex-col items-center gap-4 rounded-card-lg border border-border-subtle bg-surface-light p-5 shadow-card md:p-6">
      <div className="flex w-full items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => openModal({ kind: "seat" })}
          className="font-title text-title-md text-accent-primary hover:underline"
        >
          Visual Meja {seat?.tableCode ?? "#W4"}
        </button>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 font-label text-label-md tabular-nums text-accent-primary">
          {count} Porsi di Meja
        </span>
      </div>

      {/* Meja Kayu Bundar Besar + Piring Foto Menu Asli yang Muncul Dinamis */}
      <div className="relative size-64 rounded-full border-4 border-border-warm bg-secondary-soft p-2.5 shadow-modal sm:size-80 lg:size-[350px]">
        <div className="relative size-full overflow-hidden rounded-full border border-border-warm/60">
          <Image
            src={STITCH_IMAGES.woodenTable}
            alt="Visual meja kayu bundar TOSS Cafe"
            fill
            sizes="(max-width: 768px) 320px, 360px"
            className="object-cover"
          />

          {/* Keadaan kosong: ajakan lembut di tengah meja */}
          {shown.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
              <div className="rounded-card border border-border-warm bg-secondary-soft/90 px-4 py-3 shadow-card backdrop-blur-xs">
                <p className="font-title text-label-lg text-text-warm-dark">
                  Mejamu masih kosong
                </p>
                <p className="mt-0.5 font-body text-xs text-secondary-hover">
                  Klik tombol + di menu untuk menata piring
                </p>
              </div>
            </div>
          ) : null}

          {/* Piring Foto Menu Nyata dari public/menus/*.png */}
          <AnimatePresence>
            {shown.map((line, i) => {
              const pos = platePosition(i, shown.length);
              const imgSrc = imageForLine(line);
              const canOpenDetail = !line.menuId.startsWith("extra:");
              return (
                <motion.button
                  key={line.lineId}
                  type="button"
                  title={`${line.qty}× ${line.name}`}
                  aria-label={`${line.qty}× ${line.name}`}
                  onClick={() =>
                    canOpenDetail && openModal({ kind: "dish", menuId: line.menuId })
                  }
                  initial={
                    reduced
                      ? { opacity: 1 }
                      : { scale: 0.45, opacity: 0, rotate: -14 }
                  }
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={reduced ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  style={{ left: pos.left, top: pos.top }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${pos.sizeCls}`}
                >
                  <span className="relative block size-full overflow-hidden rounded-full border-[3px] border-surface-light bg-surface-light shadow-modal">
                    <Image
                      src={imgSrc}
                      alt={line.name}
                      fill
                      sizes="144px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="absolute -right-1 -top-1 inline-flex min-w-6 items-center justify-center rounded-full border-2 border-surface-light bg-accent-primary px-1.5 py-0.5 font-label text-[11px] tabular-nums text-surface-light shadow-card">
                    {line.qty}×
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {extraCount > 0 ? (
          <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border-warm bg-accent-primary px-3 py-1 font-label text-label-sm text-surface-light shadow-card">
            +{extraCount} menu lain di struk
          </span>
        ) : null}
      </div>

      <p className="line-clamp-2 text-center font-body text-body-md text-text-muted">
        {cart.length > 0
          ? `Di atas mejamu: ${summaryNames}.`
          : "Pilih menu di sebelah kanan untuk melihat piringnya tersaji langsung di atas meja."}
      </p>

      {cart.length === 0 ? (
        <button
          type="button"
          onClick={fillRecommendedCombo}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-secondary-soft px-4 py-2 font-label text-label-md text-text-warm-dark transition-colors hover:border-secondary"
        >
          <Sparkles className="size-3.5 text-secondary-hover" aria-hidden />
          Isi Paket Favorit TOSS (64k)
        </button>
      ) : null}
    </div>
  );
}

/* ───────────── Kolom Kanan: Kartu Struk MEJAMU ala Video 00:11–00:16 ───────────── */
function ReceiptCard() {
  const branch = useTossStore(selectBranch);
  const cart = useTossStore((s) => s.cart);
  const total = useTossStore(selectCartTotal);
  const setQty = useTossStore((s) => s.setQty);
  const remove = useTossStore((s) => s.removeFromCart);
  const clear = useTossStore((s) => s.clearCart);
  const openModal = useTossStore((s) => s.openModal);

  return (
    <aside
      aria-label="Struk pesanan MEJAMU"
      className="flex flex-col overflow-hidden rounded-card-lg border border-border-warm bg-secondary-soft shadow-card lg:sticky lg:top-24"
    >
      {/* Header Struk Solid Poseidon */}
      <div className="flex items-center justify-between bg-accent-primary px-4 py-3.5 text-surface-light md:px-5">
        <h3 className="font-title text-title-md !text-surface-light">MEJAMU</h3>
        <span className="font-label text-label-sm uppercase text-border-warm">
          {branch.name.replace("TOSS ", "")}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4 md:gap-4 md:p-5">
        {cart.length === 0 ? (
          <p className="py-2 font-body text-body-md text-text-warm-dark">
            Mejamu masih kosong. Tambah menu pre-order atau langsung reservasi meja di bawah.
          </p>
        ) : (
          <ul className="flex max-h-64 flex-col gap-2.5 overflow-y-auto pr-1 text-text-warm-dark">
            {cart.map((l) => (
              <li
                key={l.lineId}
                className="flex flex-col gap-1 border-b border-dashed border-border-warm/80 pb-2 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-2 font-body text-body-md">
                  <div className="min-w-0">
                    <span className="font-medium">
                      {l.qty}× {l.name}
                    </span>
                    {l.variant ? (
                      <span className="block text-xs text-secondary-hover">
                        Varian: {l.variant}
                      </span>
                    ) : null}
                    {l.extras?.length ? (
                      <span className="block text-xs text-secondary-hover">
                        + {l.extras.join(", ")}
                      </span>
                    ) : null}
                    {l.note ? (
                      <span className="block text-xs italic text-secondary-hover">
                        “{l.note}”
                      </span>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-label tabular-nums">
                    {formatRupiahShort(l.unitPrice * l.qty)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Kurangi ${l.name}`}
                    onClick={() => setQty(l.lineId, l.qty - 1)}
                    className="inline-flex size-7 items-center justify-center rounded-lg border border-border-warm bg-surface-light text-accent-primary hover:bg-accent-soft"
                  >
                    <Minus className="size-3" aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={`Tambah ${l.name}`}
                    onClick={() => setQty(l.lineId, l.qty + 1)}
                    className="inline-flex size-7 items-center justify-center rounded-lg border border-border-warm bg-surface-light text-accent-primary hover:bg-accent-soft"
                  >
                    <Plus className="size-3" aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={`Hapus ${l.name}`}
                    onClick={() => remove(l.lineId)}
                    className="ml-auto inline-flex size-7 items-center justify-center rounded-lg text-secondary-hover hover:bg-surface-light"
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-border-warm pt-3">
          <span className="font-label text-label-md uppercase text-text-warm-dark">
            Estimasi Total
          </span>
          <span className="font-headline text-title-lg tabular-nums text-accent-primary md:text-headline-md">
            Rp {formatRupiahShort(total)}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <a
            href="#reservasi"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-primary px-4 py-3 font-label text-label-lg text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active"
          >
            <MessageSquare className="size-4" aria-hidden />
            <span>PESAN VIA WHATSAPP</span>
          </a>
          <button
            type="button"
            onClick={() => openModal({ kind: "summary" })}
            className="w-full rounded-lg border-[1.5px] border-accent-primary px-4 py-2 font-label text-label-md text-accent-primary transition-colors hover:bg-accent-soft"
          >
            PRATINJAU PESAN WA
          </button>
          {cart.length > 0 ? (
            <button
              type="button"
              onClick={clear}
              className="mt-0.5 text-center font-label text-label-sm text-secondary-hover underline underline-offset-2"
            >
              Kosongkan Meja
            </button>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

/* ───────────── Seksi [02] Atur Mejamu Sendiri ───────────── */
export function TableBuilderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, 0.05);

  const branch = useTossStore(selectBranch);
  const group = useTossStore((s) => s.tableGroup);
  const setGroup = useTossStore((s) => s.setTableGroup);
  const count = useTossStore(selectCartCount);
  const total = useTossStore(selectCartTotal);
  const addToCart = useTossStore((s) => s.addToCart);
  const addExtra = useTossStore((s) => s.addExtraToCart);
  const openModal = useTossStore((s) => s.openModal);
  const notice = useTossStore((s) => s.branchSwitchNotice);
  const dismiss = useTossStore((s) => s.dismissBranchNotice);

  const visible = useMemo(() => getVisibleMenu(branch.id), [branch.id]);
  const groupDef = MENU_GROUPS.find((g) => g.id === group) ?? MENU_GROUPS[0];
  const rows = useMemo(
    () =>
      visible
        .filter((i) => groupDef.categories.includes(i.category))
        .sort((a, b) => Number(a.soldOut) - Number(b.soldOut)),
    [visible, groupDef],
  );

  return (
    <section
      id="atur-meja"
      ref={sectionRef}
      aria-labelledby="atur-meja-title"
      className="bg-surface-light py-12 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-toss flex-col gap-5 px-5 md:gap-gutter-lg md:px-12">
        {/* Header Seksi + Switcher Cabang */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2
              id="atur-meja-title"
              className="font-headline text-headline-lg-mobile uppercase text-accent-primary md:text-headline-lg"
            >
              Atur Mejamu Sendiri
            </h2>
            <p className="font-body text-body-md text-text-muted">
              Pilih menu favoritmu dan lihat langsung piringnya tersusun di atas meja.
            </p>
          </div>

          <BranchPill variant="builder" />
        </div>

        {/* Notifikasi saat ganti cabang menyaring item eksklusif */}
        {notice.length > 0 ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-card border border-border-warm bg-secondary-soft p-4 font-body text-body-md text-text-warm-dark"
          >
            <Info className="mt-0.5 size-4 shrink-0 text-secondary-hover" aria-hidden />
            <p className="flex-1">
              Menu berikut dihapus otomatis karena tidak tersedia di{" "}
              <strong>{branch.name}</strong>: <strong>{notice.join(", ")}</strong>.
            </p>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Tutup pemberitahuan"
              className="rounded-lg p-1 hover:bg-surface-light"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ) : null}

        {/* 3-Column Interactive Table Builder (proporsi video 00:11–00:16) */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-gutter-lg">
          {/* Kiri: Meja Kayu Hidup */}
          <div className="lg:col-span-5">
            <VisualTableCard />
          </div>

          {/* Tengah: Tab Garis Bawah + Daftar Menu Bergambar */}
          <div className="flex flex-col gap-4 rounded-card-lg border border-border-subtle bg-surface-subtle/45 p-4 md:p-5 lg:col-span-4">
            {/* Underlined Category Tabs ala video */}
            <div
              role="tablist"
              aria-label="Kategori menu"
              className="no-scrollbar flex items-center gap-4 overflow-x-auto border-b border-border-subtle pb-2"
            >
              {MENU_GROUPS.map((g) => {
                const isActive = g.id === group;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGroup(g.id)}
                    className={`relative shrink-0 pb-1.5 font-label text-label-md uppercase transition-colors ${
                      isActive
                        ? "border-b-2 border-accent-primary text-accent-primary"
                        : "text-text-muted hover:text-accent-primary"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop: Daftar Baris Menu Bergambar */}
            <ul className="hidden max-h-[430px] flex-col divide-y divide-border-subtle overflow-y-auto pr-1 md:flex">
              {rows.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <button
                    type="button"
                    onClick={() => openModal({ kind: "dish", menuId: item.id })}
                    aria-label={`Lihat foto ${item.name}`}
                    className={`relative size-11 shrink-0 overflow-hidden rounded-full border border-border-warm/80 bg-surface-light ${
                      item.soldOut ? "opacity-50 grayscale" : ""
                    }`}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <button
                        type="button"
                        onClick={() => openModal({ kind: "dish", menuId: item.id })}
                        className={`truncate text-left font-label text-label-lg underline-offset-2 hover:underline ${
                          item.soldOut
                            ? "line-through text-text-muted"
                            : "text-text-primary"
                        }`}
                      >
                        {item.name}
                      </button>
                      <span aria-hidden className="menu-dots h-2 min-w-3 flex-1" />
                      <span
                        className={`shrink-0 font-label text-label-lg tabular-nums ${
                          item.soldOut ? "text-text-muted" : "text-accent-primary"
                        }`}
                      >
                        {formatRupiahShort(item.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 font-body text-xs text-text-muted">
                      {item.description}
                    </p>
                    {item.badges?.length || item.variants?.length ? (
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {item.badges?.map((b) => (
                          <MenuBadgePill key={b} badge={b} />
                        ))}
                        {item.variants?.length ? (
                          <span className="font-body text-xs text-text-muted">
                            Varian: {item.variants.join(" / ")}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  <AddControl item={item} />
                </li>
              ))}
            </ul>

            {/* Mobile: Horizontal Swipeable Photo Cards */}
            <ul className="no-scrollbar flex snap-x gap-3 overflow-x-auto pb-2 md:hidden">
              {rows.map((item) => (
                <li
                  key={item.id}
                  className="flex w-[205px] shrink-0 snap-start flex-col justify-between gap-2.5 rounded-card-lg border border-border-subtle bg-surface-light p-3.5 shadow-card"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openModal({ kind: "dish", menuId: item.id })}
                      aria-label={`Lihat detail ${item.name}`}
                      className={`relative mx-auto mb-2.5 block size-24 overflow-hidden rounded-full border-2 border-border-warm bg-secondary-soft ${
                        item.soldOut ? "opacity-55 grayscale" : ""
                      }`}
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </button>
                    <span
                      className={`block text-center font-label text-label-sm uppercase ${
                        item.soldOut ? "text-text-muted" : "text-secondary-hover"
                      }`}
                    >
                      {CATEGORY_DISPLAY_ID[item.category]}
                    </span>
                    <h3
                      className={`mt-0.5 text-center font-title text-label-lg ${
                        item.soldOut
                          ? "line-through text-text-muted"
                          : "text-accent-primary"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openModal({ kind: "dish", menuId: item.id })}
                        className="hover:underline"
                      >
                        {item.name}
                      </button>
                    </h3>
                    {item.badges?.length ? (
                      <div className="mt-1.5 flex flex-wrap justify-center gap-1">
                        {item.badges.map((b) => (
                          <MenuBadgePill key={b} badge={b} />
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between border-t border-border-subtle pt-2">
                    <span
                      className={`font-headline text-title-md tabular-nums ${
                        item.soldOut ? "text-text-muted" : "text-accent-primary"
                      }`}
                    >
                      {formatRupiahShort(item.price)}
                    </span>
                    <AddControl item={item} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanan: Struk MEJAMU */}
          <div className="lg:col-span-3">
            <ReceiptCard />
          </div>
        </div>

        {/* Pita Cepat Penuh di Bawah: 18 Tambahan & Topping + 4 Minuman Cepat (00:15–00:16) */}
        <div className="flex flex-col gap-3 rounded-card-lg border border-border-warm bg-secondary-soft/75 p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md uppercase text-text-warm-dark">
              Tambahan, Topping ({EXTRAS.length}) &amp; Minuman Cepat
            </span>
            <span className="font-body text-xs text-secondary-hover">
              Ketuk untuk langsung masuk ke struk mejamu
            </span>
          </div>

          <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
            {QUICK_DRINKS.map((drink) => (
              <button
                key={drink.id}
                type="button"
                onClick={() => addToCart({ menuId: drink.id })}
                className="group flex shrink-0 items-center gap-2 rounded-lg border border-border-default bg-surface-light py-1.5 pr-3 pl-1.5 transition-colors hover:border-accent-primary"
              >
                <span className="relative size-8 overflow-hidden rounded-full border border-border-warm">
                  <Image
                    src={drink.imageUrl}
                    alt={drink.name}
                    fill
                    sizes="32px"
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </span>
                <span className="font-label text-label-sm text-accent-primary">
                  + {drink.name} ({formatRupiahShort(drink.price)})
                </span>
              </button>
            ))}

            <span aria-hidden className="h-6 w-px shrink-0 bg-border-warm" />

            {ORDERED_EXTRAS.flatMap((x) =>
              getExtraPortionOptions(x).map((opt) => (
                <button
                  key={`${x.id}-${opt.price}`}
                  type="button"
                  onClick={() => addExtra(x.id, opt.price)}
                  className="shrink-0 rounded-lg border border-border-warm bg-surface-light px-3 py-2 font-label text-label-sm text-text-warm-dark transition-colors hover:border-secondary hover:bg-secondary-soft"
                >
                  + {x.name} +{formatRupiahShort(opt.price)}
                </button>
              )),
            )}
          </div>
        </div>
      </div>

      {/* Bar Ringkasan Sticky Mobile (tepat di atas BottomMarquee) */}
      {inView && count > 0 ? (
        <div className="fixed inset-x-0 bottom-10 z-30 border-t border-border-warm bg-secondary-soft px-5 py-2.5 shadow-modal md:bottom-11 lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-text-warm-dark">
                Mejamu ({count} item)
              </span>
              <span className="font-headline text-title-lg tabular-nums text-accent-primary">
                Rp {formatRupiahShort(total)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => openModal({ kind: "summary" })}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent-primary px-4 py-2.5 font-label text-label-md text-surface-light"
            >
              <MessageSquare className="size-4" aria-hidden />
              <span>PESAN WHATSAPP</span>
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
