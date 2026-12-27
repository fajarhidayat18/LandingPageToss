"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SoldOutPill } from "@/components/ui/MenuBadges";
import {
  formatRupiahShort,
  getFavoriteCards,
  isAvailableAtBranch,
  isSoldOutAtBranch,
} from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { BADGE_LABEL } from "@/lib/menuDisplay";
import { selectBranch, useTossStore } from "@/store/useTossStore";
import type { MenuItem } from "@/types/toss";

const FAVORITE_ORDER = [
  "paket-kenyang-2",
  "nasi-gulai-rendang",
  "roti-canai-rendang",
  "kids-chicken-bento",
];

function favoriteTag(item: MenuItem): { label: string; tone: "poseidon" | "warm" } {
  if (item.badges?.includes("SPECIAL_RAMADHAN")) {
    return { label: BADGE_LABEL.SPECIAL_RAMADHAN, tone: "warm" };
  }
  if (item.badges?.includes("GRATIS_MAINAN")) {
    return { label: BADGE_LABEL.GRATIS_MAINAN, tone: "warm" };
  }
  return { label: BADGE_LABEL.FAVORIT, tone: "poseidon" };
}

const FAVORITES = [...getFavoriteCards()]
  .sort((a, b) => {
    const ai = FAVORITE_ORDER.indexOf(a.id);
    const bi = FAVORITE_ORDER.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  })
  .map((item) => {
    const tag = favoriteTag(item);
    return {
      item,
      tagLabel: tag.label,
      tagTone: tag.tone,
      description: item.description,
    };
  });

export function KitchenAndFavorites() {
  const branch = useTossStore(selectBranch);
  const addToCart = useTossStore((s) => s.addToCart);
  const openModal = useTossStore((s) => s.openModal);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const handleAdd = (menuId: string) => {
    if (addToCart({ menuId })) {
      setJustAdded(menuId);
      setTimeout(() => setJustAdded((cur) => (cur === menuId ? null : cur)), 1500);
    }
  };

  return (
    <section aria-labelledby="dapur-toss-title" className="relative bg-canvas pb-12 md:pb-20">
      {/* Full-Bleed Atmospheric Kitchen Banner (00:19–00:21) — Animated WebP Dapur + Inca Gold 30% scrim */}
      <div className="relative overflow-hidden bg-text-warm-dark pt-12 pb-24 md:pt-20 md:pb-40">
        <Image
          src="/videos/backbound-vidio-dapur.webp"
          alt=""
          aria-hidden
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center motion-reduce:hidden"
        />
        <Image
          src={STITCH_IMAGES.splitHotRobakKitchen}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="hidden object-cover opacity-35 mix-blend-multiply motion-reduce:block"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-secondary/40 mix-blend-multiply"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-text-warm-dark/88 via-text-warm-dark/60 to-secondary-hover/35"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-text-warm-dark/70 via-transparent to-text-warm-dark/30"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-toss flex-wrap items-end justify-between gap-6 px-5 md:px-12">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-label text-label-md uppercase text-border-warm">
              DAPUR TOSS CAFE • SEJAK 2015
            </span>
            <h2
              id="dapur-toss-title"
              className="font-headline text-headline-lg-mobile uppercase !text-surface-light text-balance md:text-display-lg"
            >
              Robak Hangat, Bumbu Mantap, Pas Buat Rame-Rame.
            </h2>
            <p className="max-w-xl font-body text-body-md text-secondary-soft md:text-body-lg">
              Dimasak segar sesuai pesanan dari dapur terbuka TOSS — siap menemani sesi WFC,
              makan keluarga, hingga nongkrong malam.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface-light px-6 py-3 font-label text-label-lg text-accent-primary shadow-modal transition-colors hover:bg-secondary-soft"
          >
            <span>LIHAT SEMUA MENU</span>
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      {/* 4 Kartu Favorit Overlap (#F4F3F6) */}
      <div className="relative z-20 mx-auto -mt-14 w-full max-w-toss px-5 md:-mt-28 md:px-12">
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-gutter-lg md:overflow-visible md:pb-0">
          {FAVORITES.map(({ item, tagLabel, tagTone, description }) => {
            const unavailable =
              !isAvailableAtBranch(item, branch.id) ||
              isSoldOutAtBranch(item, branch.id);
            const added = justAdded === item.id;

            return (
              <article
                key={item.id}
                className="flex w-[256px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-card-lg border border-border-subtle bg-surface-light shadow-modal md:w-auto"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openModal({ kind: "dish", menuId: item.id })}
                    aria-label={`Lihat detail ${item.name}`}
                    className="group relative block h-44 w-full overflow-hidden md:h-52"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 256px, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-label text-label-sm md:px-3 md:py-1 md:text-label-md ${
                        tagTone === "poseidon"
                          ? "border-border-default bg-accent-soft text-accent-primary"
                          : "border-border-warm bg-secondary-soft text-secondary-hover"
                      }`}
                    >
                      {tagLabel}
                    </span>
                  </button>

                  <div className="flex flex-col gap-1.5 p-4 md:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-title text-title-md text-accent-primary text-balance">
                        <button
                          type="button"
                          onClick={() => openModal({ kind: "dish", menuId: item.id })}
                          className="text-left uppercase hover:underline"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <span className="shrink-0 font-headline text-title-md tabular-nums text-secondary-hover">
                        {formatRupiahShort(item.price)}
                      </span>
                    </div>
                    <p className="line-clamp-2 font-body text-body-md text-text-muted">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 md:px-5 md:pb-5">
                  {unavailable ? (
                    <SoldOutPill />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAdd(item.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-accent-primary px-3 py-2.5 font-label text-label-md text-accent-primary transition-colors hover:bg-accent-soft md:text-label-lg"
                    >
                      {added ? (
                        <>
                          <Check className="size-4" aria-hidden /> Masuk Meja
                        </>
                      ) : (
                        "+ Tambah ke Meja"
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {justAdded ? "Menu favorit ditambahkan ke mejamu" : ""}
        </p>
      </div>
    </section>
  );
}
