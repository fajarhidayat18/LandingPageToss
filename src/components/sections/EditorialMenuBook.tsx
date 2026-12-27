"use client";

import { BookOpen, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { MenuBadgePill, SoldOutPill } from "@/components/ui/MenuBadges";
import {
  CATALOG_INTEGRITY_SUMMARY,
  EXTRAS,
  MENU_ITEMS,
  TOSS_BOOK_CHAPTERS,
  formatRupiahShort,
  getExtraPortionOptions,
} from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CATEGORY_DISPLAY_ID, publicNote } from "@/lib/menuDisplay";
import { getVisibleMenu, selectBranch, useTossStore } from "@/store/useTossStore";
import type { BookChapterId, MenuCategory } from "@/types/toss";

const CHAPTER_COVER_IMAGE: Record<BookChapterId, string> = {
  1: "/menus/robak smoked beef.png",
  2: "/menus/nasi lemak rendang.png",
  3: "/menus/mie carbonara.png",
  4: "/menus/nasi gulai rendang.png",
  5: "/menus/biscoff coffee.png",
  6: "/menus/shaved ice biscoff.png",
};

const CHAPTER_TAGLINE: Record<BookChapterId, string> = {
  1: "Roti bakar tebal renyah & camilan favorit buat sharing rame-rame.",
  2: "Nasi goreng smoky, bistik ayam, sambal bawang, hingga nasi lemak wangi santan.",
  3: "Rice bowl praktis, bakmie ayam jamur klasik, dan kreasi mie creamy TOSS.",
  4: "Sajian Special Ramadhan, Mie Pedas Lava eksklusif cabang, dan Kids Bento gratis mainan.",
  5: "Racikan kopi susu Biscoff, minuman coklat macchiato, hingga mocktail segar.",
  6: "Es serut lembut pelepas dahaga dan 18 topping tambahan sesuai seleramu.",
};

type VisibleItem = ReturnType<typeof getVisibleMenu>[number];

function priceRangeLabel(prices: number[]): string {
  if (prices.length === 0) return "";
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max
    ? formatRupiahShort(min)
    : `${formatRupiahShort(min)} – ${formatRupiahShort(max)}`;
}

function BookItemRow({ item }: { item: VisibleItem }) {
  const openModal = useTossStore((s) => s.openModal);
  const note = publicNote(item);
  const variantHint = item.variants?.length
    ? ` (${item.variants.join(" / ")})`
    : "";

  return (
    <li>
      <div className="flex items-baseline gap-2">
        <button
          type="button"
          onClick={() => openModal({ kind: "dish", menuId: item.id })}
          aria-label={`Lihat detail ${item.name}`}
          className={`text-left font-label text-body-md underline-offset-2 hover:underline ${
            item.soldOut ? "line-through text-text-muted" : "text-text-warm-dark"
          }`}
        >
          {item.name}
          {variantHint}
        </button>
        <span aria-hidden className="menu-dots h-2 min-w-3 flex-1" />
        <span
          className={`shrink-0 font-label tabular-nums ${
            item.soldOut ? "text-text-muted" : "text-accent-primary"
          }`}
        >
          {formatRupiahShort(item.price)}
        </span>
      </div>

      <p className="mt-0.5 font-body text-xs text-secondary-hover/90">
        {item.description}
      </p>

      {item.soldOut || item.badges?.length || note ? (
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {item.soldOut ? <SoldOutPill /> : null}
          {item.badges?.map((b) => (
            <MenuBadgePill key={b} badge={b} />
          ))}
          {note ? (
            <span className="font-body text-[11px] text-secondary-hover">{note}</span>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

/**
 * Seksi [06] Buku Menu 3D Interaktif (00:25–00:32 referensi):
 * - spread = 0 : Sampul Depan Tertutup (Hardcover Poseidon + Logo Resmi TOSS)
 * - spread = 1..6 : 6 Bab Terbuka (Halaman Kiri Foto Full-Bleed public/menus/, Halaman Kanan Kertas Menu #F7EDDE)
 * - spread = 7 : Halaman Penutup (#TOSSupyourday)
 */
export function EditorialMenuBook() {
  const branch = useTossStore(selectBranch);
  const addExtra = useTossStore((s) => s.addExtraToCart);
  const reduced = usePrefersReducedMotion();

  // Mulai pada Bab 1 di SSR agar 91 menu langsung terindeks & mudah diakses, tapi sediakan mode sampul 0 & penutup 7
  const [spread, setSpread] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const menu = useMemo(() => getVisibleMenu(branch.id), [branch.id]);
  const hiddenCount = MENU_ITEMS.length - menu.length;
  const totalSpreads = TOSS_BOOK_CHAPTERS.length + 2; // 0 (cover), 1..6 (chapters), 7 (back)

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, next));
    if (clamped === spread) return;
    setDirection(clamped > spread ? 1 : -1);
    setSpread(clamped);
  };

  const activeChapter =
    spread >= 1 && spread <= TOSS_BOOK_CHAPTERS.length
      ? TOSS_BOOK_CHAPTERS[spread - 1]
      : null;

  const chapterCategories = useMemo<MenuCategory[]>(
    () =>
      activeChapter
        ? [...activeChapter.leftCategories, ...activeChapter.rightCategories]
        : [],
    [activeChapter],
  );

  const chapterItems = useMemo(
    () =>
      chapterCategories.length
        ? menu.filter((i) => chapterCategories.includes(i.category))
        : [],
    [chapterCategories, menu],
  );

  return (
    <section
      id="menu"
      aria-labelledby="buku-menu-title"
      className="relative overflow-hidden border-y border-border-subtle bg-canvas py-14 md:py-24"
    >
      {/* Watermark Tipografi Raksasa di Latar Buku (00:25–00:32) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[110px] leading-none uppercase tracking-tight text-surface-light/35 sm:text-[170px] md:text-[230px]">
          BUKU MENU
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-toss flex-col items-center gap-6 px-5 md:gap-8 md:px-12">
        {/* Header Ringkas di Atas Buku */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <span className="font-label text-label-sm uppercase text-text-primary md:text-label-md">
            KATALOG LENGKAP {CATALOG_INTEGRITY_SUMMARY.totalCatalogEntries} MENU •{" "}
            {branch.name.toUpperCase()}
          </span>
          <h2
            id="buku-menu-title"
            className="font-headline text-headline-lg-mobile uppercase text-accent-primary md:text-headline-lg"
          >
            Buka Buku Menu
          </h2>
          <p className="font-body text-body-md text-text-primary/85">
            Klik sampul atau panah untuk membalik halaman 3D • Ketuk nama menu untuk tambah topping.
          </p>
        </div>

        {/* Panggung Buku 3D (perspective: 1800px) */}
        <div className="toss-book-perspective flex w-full justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {spread === 0 ? (
              /* ── SAMPUL HARDCOVER TERTUTUP (00:25) ── */
              <motion.div
                key="cover"
                initial={
                  reduced ? { opacity: 0 } : { rotateY: -22, opacity: 0, scale: 0.96 }
                }
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={
                  reduced ? { opacity: 0 } : { rotateY: -35, opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-sm"
              >
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  aria-label="Buka Buku Menu TOSS Cafe"
                  className="group relative flex aspect-[3/4] w-full flex-col items-center justify-between overflow-hidden rounded-r-card-lg rounded-l-md border-2 border-border-warm bg-accent-active p-8 text-center text-surface-light shadow-modal transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Punggung Buku Kiri */}
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-accent-primary/80 via-border-warm/25 to-transparent"
                  />
                  {/* Bingkai Garis Emas Dalam */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-3.5 rounded-card border border-border-warm/45"
                  />

                  <span className="relative z-10 font-label text-label-sm uppercase tracking-widest text-border-warm">
                    EST. 2015 • 100% HALAL
                  </span>

                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="relative size-24 overflow-hidden rounded-full border-2 border-border-warm bg-secondary-soft p-1.5 shadow-modal transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={STITCH_IMAGES.logo}
                        alt="Logo Resmi TOSS Cafe"
                        fill
                        sizes="96px"
                        className="rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-display text-headline-lg-mobile uppercase !text-surface-light md:text-headline-lg">
                        TOSS Cafe
                      </p>
                      <p className="mt-1 font-title text-title-md text-border-warm">
                        Buku Menu Lengkap
                      </p>
                    </div>
                    <p className="max-w-[22ch] font-body text-body-md text-accent-soft">
                      73 Sajian Andalan &amp; 18 Tambahan dalam 6 Bab Pilihan
                    </p>
                  </div>

                  <span className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-surface-light px-5 py-2.5 font-label text-label-md text-accent-primary shadow-card transition-colors group-hover:bg-secondary-soft">
                    <BookOpen className="size-4" aria-hidden />
                    <span>Buka Buku Menu →</span>
                  </span>
                </button>
              </motion.div>
            ) : activeChapter ? (
              /* ── BUKU TERBUKA 2 HALAMAN (00:26–00:31): Kiri Foto Editorial, Kanan Kertas Menu ── */
              <motion.div
                key={`chapter-${activeChapter.chapter}`}
                role="group"
                aria-roledescription="halaman buku menu"
                aria-label={`Bab ${activeChapter.chapter} dari ${TOSS_BOOK_CHAPTERS.length}: ${activeChapter.title}`}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : {
                        rotateY: direction > 0 ? 16 : -16,
                        opacity: 0,
                        scale: 0.985,
                      }
                }
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        rotateY: direction > 0 ? -16 : 16,
                        opacity: 0,
                        scale: 0.985,
                      }
                }
                transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-card-lg border-2 border-border-warm bg-secondary-soft shadow-modal md:min-h-[560px] md:grid-cols-2"
              >
                {/* Bayangan Punggung Buku Tengah (Desktop) */}
                <span
                  aria-hidden
                  className="toss-book-spine pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 md:block"
                />

                {/* HALAMAN KIRI: Foto Full-Bleed Bab + Tajuk Editorial */}
                <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-accent-active p-6 text-surface-light md:min-h-[560px] md:p-9">
                  <Image
                    src={CHAPTER_COVER_IMAGE[activeChapter.chapter]}
                    alt={activeChapter.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-accent-active/92 via-accent-active/35 to-accent-active/20"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-border-warm/70 bg-accent-active/80 px-3 py-1 font-label text-label-sm uppercase text-border-warm">
                      Bab 0{activeChapter.chapter} / 0{TOSS_BOOK_CHAPTERS.length}
                    </span>
                    <span className="rounded-full bg-surface-light/95 px-3 py-1 font-label text-label-sm tabular-nums text-accent-primary">
                      {activeChapter.includesExtrasOnRight
                        ? `${chapterItems.length} Es Serut + ${EXTRAS.length} Extras`
                        : `${chapterItems.length} Menu Aktif`}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto flex flex-col gap-2 pt-16">
                    <h3 className="font-display text-headline-lg-mobile uppercase !text-surface-light md:text-headline-lg">
                      {activeChapter.title}
                    </h3>
                    <p className="max-w-sm font-body text-body-md text-accent-soft">
                      {CHAPTER_TAGLINE[activeChapter.chapter]}
                    </p>
                    <span className="mt-1 font-label text-label-md text-border-warm">
                      Kisaran harga:{" "}
                      {priceRangeLabel(chapterItems.map((i) => i.price))}
                    </span>
                  </div>
                </div>

                {/* HALAMAN KANAN: Lembar Kertas Menu Hangat (#F7EDDE) */}
                <div className="flex max-h-[560px] flex-col gap-5 overflow-y-auto bg-secondary-soft p-6 text-text-warm-dark md:p-9">
                  {chapterCategories.map((cat) => {
                    const items = menu.filter((i) => i.category === cat);
                    return (
                      <div key={cat} className="flex flex-col gap-3">
                        <div className="flex items-center justify-between border-b border-border-warm pb-2">
                          <h4 className="font-headline text-title-lg uppercase !text-text-warm-dark">
                            {CATEGORY_DISPLAY_ID[cat]} ({items.length})
                          </h4>
                          <span className="font-label text-label-sm text-secondary-hover">
                            {items.length > 0
                              ? priceRangeLabel(items.map((i) => i.price))
                              : "Khusus Cabang Lain"}
                          </span>
                        </div>

                        {items.length === 0 ? (
                          <p className="font-body text-body-md text-secondary-hover">
                            Menu kategori ini khusus tersedia di cabang Tanray &amp; Siantan.
                          </p>
                        ) : (
                          <ul className="flex flex-col gap-2.5">
                            {items.map((item) => (
                              <BookItemRow key={item.id} item={item} />
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}

                  {/* Tambahan 18 Extras pada Bab 6 */}
                  {activeChapter.includesExtrasOnRight ? (
                    <div className="flex flex-col gap-3 pt-1">
                      <div className="flex items-center justify-between border-b border-border-warm pb-2">
                        <h4 className="font-headline text-title-lg uppercase !text-text-warm-dark">
                          Tambahan &amp; Topping ({EXTRAS.length})
                        </h4>
                        <span className="font-label text-label-sm text-secondary-hover">
                          {priceRangeLabel(
                            EXTRAS.flatMap((x) =>
                              getExtraPortionOptions(x).map((o) => o.price),
                            ),
                          )}
                        </span>
                      </div>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-5">
                        {EXTRAS.map((x) => (
                          <li key={x.id} className="flex items-baseline gap-2">
                            <button
                              type="button"
                              onClick={() => addExtra(x.id, x.price)}
                              className="text-left font-label text-body-md text-text-warm-dark underline-offset-2 hover:underline"
                            >
                              + {x.name}
                            </button>
                            <span aria-hidden className="menu-dots h-2 min-w-3 flex-1" />
                            <span className="shrink-0 font-label tabular-nums text-accent-primary">
                              {x.priceLabel ?? formatRupiahShort(x.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : (
              /* ── HALAMAN PENUTUP (00:32) ── */
              <motion.div
                key="closing"
                initial={reduced ? { opacity: 0 } : { rotateY: 16, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { rotateY: -16, opacity: 0 }}
                transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-card-lg border-2 border-border-warm bg-secondary-soft shadow-modal md:min-h-[460px] md:grid-cols-2"
              >
                <span
                  aria-hidden
                  className="toss-book-spine pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 md:block"
                />
                <div className="flex flex-col items-center justify-center gap-4 border-b border-border-warm bg-accent-active p-8 text-center text-surface-light md:border-b-0">
                  <span className="font-label text-label-sm uppercase text-border-warm">
                    SIAP NONGKRONG DI {branch.name.toUpperCase()}?
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile !text-surface-light md:text-headline-lg">
                    Pesan Meja &amp; Pre-Order Sekarang
                  </h3>
                  <p className="max-w-xs font-body text-body-md text-accent-soft">
                    Semua menu yang kamu pilih otomatis masuk ke format pesan WhatsApp kasir cabang.
                  </p>
                  <a
                    href="#reservasi"
                    className="rounded-lg bg-surface-light px-6 py-3 font-label text-label-lg text-accent-primary transition-colors hover:bg-secondary-soft"
                  >
                    Lanjut ke Reservasi →
                  </a>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 bg-secondary-soft p-8 text-center text-text-warm-dark">
                  <Image
                    src={STITCH_IMAGES.logo}
                    alt="Logo Resmi TOSS Cafe"
                    width={72}
                    height={72}
                    className="size-16 rounded-full border-2 border-border-warm object-cover"
                  />
                  <p className="font-headline text-headline-md !text-text-warm-dark">
                    Terima Kasih!
                  </p>
                  <p className="font-label text-label-md text-secondary-hover">
                    #TOSSupyourday • Est. 2015
                  </p>
                  <button
                    type="button"
                    onClick={() => goTo(0)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-surface-light px-4 py-2 font-label text-label-md text-accent-primary transition-colors hover:bg-accent-soft"
                  >
                    <RotateCcw className="size-4" aria-hidden />
                    <span>Tutup ke Sampul Depan</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Kontrol Navigasi Halaman: Panah + Nomor Bab Bulat (00:26–00:32) */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            disabled={spread === 0}
            onClick={() => goTo(spread - 1)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default bg-surface-light text-accent-primary transition-colors hover:bg-accent-soft disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>

          <button
            type="button"
            onClick={() => goTo(0)}
            className={`rounded-full px-3.5 py-2 font-label text-label-sm uppercase transition-colors ${
              spread === 0
                ? "bg-accent-primary text-surface-light"
                : "border border-border-default bg-surface-light text-accent-primary hover:bg-accent-soft"
            }`}
          >
            Sampul
          </button>

          {TOSS_BOOK_CHAPTERS.map((ch) => {
            const isActive = spread === ch.chapter;
            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => goTo(ch.chapter)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-label text-label-sm transition-colors ${
                  isActive
                    ? "bg-accent-primary text-surface-light shadow-card"
                    : ch.chapter === 4
                      ? "border border-border-warm bg-secondary-soft text-text-warm-dark hover:border-secondary"
                      : "border border-border-default bg-surface-light text-accent-primary hover:bg-accent-soft"
                }`}
              >
                <span className="tabular-nums">{ch.chapter}</span>
                <span className="hidden sm:inline">• {ch.shortLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Halaman berikutnya"
            disabled={spread === totalSpreads - 1}
            onClick={() => goTo(spread + 1)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default bg-surface-light text-accent-primary transition-colors hover:bg-accent-soft disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>

        {hiddenCount > 0 ? (
          <p role="status" className="text-center font-body text-xs text-text-primary/80">
            Menampilkan menu aktif untuk <strong>{branch.name}</strong> ({hiddenCount} menu khusus
            cabang lain disembunyikan otomatis).
          </p>
        ) : null}
      </div>
    </section>
  );
}
