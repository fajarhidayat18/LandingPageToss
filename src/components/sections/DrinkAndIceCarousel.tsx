"use client";

import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SoldOutPill } from "@/components/ui/MenuBadges";
import {
  formatRupiahShort,
  getDrinkBarLineup,
  isAvailableAtBranch,
  isSoldOutAtBranch,
} from "@/data/menu";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CATEGORY_DISPLAY_ID } from "@/lib/menuDisplay";
import { selectBranch, useTossStore } from "@/store/useTossStore";

const DRINK_BAR_ITEMS = getDrinkBarLineup();

const KINETIC_WORDS = ["SEGAR", "DINGIN", "CREAMY", "NIKMAT"];

function DrinkTicker({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {DRINK_BAR_ITEMS.map((item) => (
        <li
          key={item.id}
          className="whitespace-nowrap px-4 font-headline text-label-lg uppercase text-surface-light md:px-6 md:text-title-lg"
        >
          {item.name} •
        </li>
      ))}
    </ul>
  );
}

export function DrinkAndIceCarousel() {
  const branch = useTossStore(selectBranch);
  const addToCart = useTossStore((s) => s.addToCart);
  const openModal = useTossStore((s) => s.openModal);
  const reduced = usePrefersReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);

  const [addedId, setAddedId] = useState<string | null>(null);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setWordIdx((w) => (w + 1) % KINETIC_WORDS.length);
    }, 2400);
    return () => clearInterval(t);
  }, [reduced]);

  const handleQuickAdd = (menuId: string) => {
    if (addToCart({ menuId })) {
      setAddedId(menuId);
      setTimeout(() => setAddedId((cur) => (cur === menuId ? null : cur)), 1400);
    }
  };

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({
      left: dir * 320,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="minuman"
      aria-labelledby="drink-bar-title"
      className="overflow-hidden bg-surface-light pb-14 md:pb-24"
    >
      {/* Inca Gold Marquee Strip (#A56B1C) */}
      <div
        aria-label="Deretan minuman segar TOSS"
        className="toss-marquee flex items-center overflow-x-auto border-y border-border-warm bg-secondary py-2.5 text-surface-light no-scrollbar motion-safe:overflow-hidden md:py-3"
      >
        <div className="toss-marquee-track flex w-max">
          <DrinkTicker />
          <DrinkTicker hidden />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-toss flex-col gap-6 px-5 pt-10 md:gap-10 md:px-12 md:pt-16">
        {/* Tajuk Kinetik Berubah-ubah ala Video 00:38–00:44 */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase text-secondary-hover md:text-label-md">
              BAR KOPI, MINUMAN &amp; ES SERUT • 01 – 08
            </span>
            <h2
              id="drink-bar-title"
              className="flex flex-wrap items-baseline gap-x-3 font-display text-display-lg-mobile uppercase text-accent-primary md:text-display-lg"
            >
              <span className="relative inline-flex h-[1.15em] min-w-[4.5ch] overflow-hidden align-bottom text-secondary">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={KINETIC_WORDS[wordIdx]}
                    initial={reduced ? { opacity: 1 } : { y: "85%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { y: "-85%", opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    {KINETIC_WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span>DI SETIAP TEGUKAN.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Geser minuman ke kiri"
              onClick={() => scrollRail(-1)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default bg-surface-light text-accent-primary transition-colors hover:bg-accent-soft"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Geser minuman ke kanan"
              onClick={() => scrollRail(1)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default bg-surface-light text-accent-primary transition-colors hover:bg-accent-soft"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        {/* Rel Horizontal Kartu Potret Miring & Bertingkat (01–08) ala Video 00:38–00:44 */}
        <div
          ref={railRef}
          className="no-scrollbar -mx-5 flex snap-x gap-5 overflow-x-auto px-5 pt-4 pb-10 md:-mx-12 md:gap-7 md:px-12 md:pb-14"
        >
          {DRINK_BAR_ITEMS.map((item, index) => {
            const num = String(item.drinkBarRank ?? index + 1).padStart(2, "0");
            const tiltCls =
              index % 2 === 0
                ? "-rotate-2 hover:rotate-0"
                : "rotate-2 md:translate-y-6 hover:rotate-0";
            const unavailable =
              !isAvailableAtBranch(item, branch.id) ||
              isSoldOutAtBranch(item, branch.id);
            const isAdded = addedId === item.id;

            return (
              <article
                key={item.id}
                className={`group relative flex h-[350px] w-[232px] shrink-0 snap-start flex-col justify-end overflow-visible transition-transform duration-300 md:h-[395px] md:w-[272px] ${tiltCls}`}
              >
                {/* Angka Besar 01–08 Menyembul di Sudut Kanan Atas */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-5 z-20 font-display text-display-lg-mobile tabular-nums leading-none text-secondary drop-shadow-sm md:text-headline-lg"
                >
                  {num}
                </span>

                {/* Foto Potret Full-Bleed + Overlay Kontras Tinggi */}
                <div className="relative flex size-full flex-col justify-end overflow-hidden rounded-card-lg border border-border-default bg-accent-active shadow-modal">
                  <button
                    type="button"
                    onClick={() => openModal({ kind: "dish", menuId: item.id })}
                    aria-label={`Lihat detail ${item.name}`}
                    className="absolute inset-0 block size-full"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 232px, 272px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>

                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-active via-accent-active/45 to-transparent"
                  />

                  <div className="relative z-10 flex flex-col gap-2.5 p-4 text-surface-light md:p-5">
                    <span className="w-fit rounded-full border border-border-warm/60 bg-accent-active/80 px-2.5 py-0.5 font-label text-[10px] uppercase text-border-warm">
                      {CATEGORY_DISPLAY_ID[item.category]}
                    </span>

                    <div>
                      <h3 className="font-display text-title-lg uppercase !text-surface-light">
                        <button
                          type="button"
                          onClick={() => openModal({ kind: "dish", menuId: item.id })}
                          className="text-left hover:underline"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="mt-1 line-clamp-2 font-body text-xs text-accent-soft">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-headline text-title-lg tabular-nums text-border-warm">
                        {formatRupiahShort(item.price)}
                      </span>
                      {unavailable ? (
                        <SoldOutPill />
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item.id)}
                          className="inline-flex items-center justify-center gap-1 rounded-lg bg-surface-light px-3.5 py-2 font-label text-label-sm text-accent-primary transition-colors hover:bg-secondary-soft"
                        >
                          {isAdded ? (
                            <>
                              <Check className="size-3.5" aria-hidden /> Masuk
                            </>
                          ) : (
                            <>
                              <Plus className="size-3.5" aria-hidden /> ke Meja
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
