"use client";

import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  formatRupiahShort,
  getMenuItemById,
  isAvailableAtBranch,
  isSoldOutAtBranch,
} from "@/data/menu";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { selectBranch, useTossStore } from "@/store/useTossStore";

interface SpotlightSlide {
  id: string;
  eyebrow: string;
  title: string;
  priceK: string;
  description: string;
  tagText: string;
  imageUrl: string;
  menuIds: string[];
}

const CANAI_RENDANG = getMenuItemById("roti-canai-rendang");
const LAVA_GURIH = getMenuItemById("mie-pedas-lava-gurih");
const KIDS_BENTO = getMenuItemById("kids-chicken-bento");

const SLIDES: SpotlightSlide[] = [
  {
    id: "canai-rendang",
    eyebrow: "SPECIAL RAMADHAN • TOSS CAFE",
    title: CANAI_RENDANG?.name ?? "Roti Canai Rendang",
    priceK: formatRupiahShort(CANAI_RENDANG?.price ?? 28000),
    description:
      CANAI_RENDANG?.description ??
      "Roti canai berlapis renyah disajikan hangat bersama rendang daging sapi kaya rempah.",
    tagText: "Berikutnya: Mie Pedas Lava 14k →",
    imageUrl: CANAI_RENDANG?.imageUrl ?? "/menus/nasi gulai rendang.png",
    menuIds: ["roti-canai-rendang"],
  },
  {
    id: "mie-pedas-lava",
    eyebrow: "EKSKLUSIF CABANG • TANRAY & SIANTAN",
    title: "Mie Pedas Lava",
    priceK: formatRupiahShort(LAVA_GURIH?.price ?? 14000),
    description:
      "Racikan mie pedas membara favorit anak muda dengan dua pilihan: Mie Pedas Lava Gurih & Mie Pedas Lava Manis.",
    tagText: "Berikutnya: Kids Chicken Bento 26k →",
    imageUrl: LAVA_GURIH?.imageUrl ?? "/menus/mie ayam geprek.png",
    menuIds: ["mie-pedas-lava-gurih", "mie-pedas-lava-manis"],
  },
  {
    id: "kids-bento",
    eyebrow: "RAMAH KELUARGA • GRATIS MAINAN",
    title: KIDS_BENTO?.name ?? "Kids Chicken Bento",
    priceK: formatRupiahShort(KIDS_BENTO?.price ?? 26000),
    description:
      KIDS_BENTO?.description ??
      "Paket bento ceria ramah anak dengan nasi, ayam crispy lembut, dan GRATIS mainan seru.",
    tagText: "Kembali: Roti Canai Rendang 28k →",
    imageUrl: KIDS_BENTO?.imageUrl ?? "/menus/kids chicken bento.png",
    menuIds: ["kids-chicken-bento"],
  },
];

export function SpecialRamadhanCard() {
  const branch = useTossStore(selectBranch);
  const addToCart = useTossStore((s) => s.addToCart);
  const openModal = useTossStore((s) => s.openModal);
  const reduced = usePrefersReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setSlideIdx((i) => (i + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(t);
  }, [reduced, paused]);

  const slide = SLIDES[slideIdx];
  const resolvedItems = slide.menuIds
    .map((id) => getMenuItemById(id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const availableHere = resolvedItems.some(
    (item) =>
      isAvailableAtBranch(item, branch.id) && !isSoldOutAtBranch(item, branch.id),
  );

  const handleAdd = (menuId: string) => {
    if (addToCart({ menuId })) {
      setJustAdded(menuId);
      setTimeout(() => setJustAdded((cur) => (cur === menuId ? null : cur)), 1500);
    }
  };

  return (
    <section
      id="special-ramadhan"
      aria-labelledby="ramadhan-spotlight-title"
      className="bg-surface-light pb-12 md:pb-20"
    >
      <div className="mx-auto w-full max-w-4xl px-5 md:px-8">
        {/* Kartu Poster Terpusat (#A56B1C + Cincin Konsentris Netral) ala Video 00:45–00:47 */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative overflow-hidden rounded-card-lg bg-secondary p-6 text-surface-light shadow-modal md:p-10"
        >
          <div
            aria-hidden
            className="toss-concentric-rings pointer-events-none absolute inset-0 opacity-75"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
            {/* Piring Bulat Berputar di Atas pada Mobile, di Kanan pada Desktop */}
            <div className="flex justify-center md:order-2 md:col-span-5 md:justify-end">
              <div className="relative size-48 rounded-full border-4 border-border-warm/80 bg-secondary-soft p-2 shadow-modal md:size-64">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.85, rotate: -18 }
                    }
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.85, rotate: 18 }
                    }
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative size-full overflow-hidden rounded-full"
                  >
                    <Image
                      src={slide.imageUrl}
                      alt={slide.title}
                      fill
                      sizes="(max-width: 768px) 192px, 256px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Teks & Aksi Kontras Tinggi (#F4F3F6 di atas #A56B1C, tombol #F4F3F6 teks #173A5E) */}
            <div className="flex flex-col items-center gap-3.5 text-center md:order-1 md:col-span-7 md:items-start md:text-left">
              <span className="font-label text-label-sm uppercase text-border-warm md:text-label-md">
                {slide.eyebrow}
              </span>

              <h2
                id="ramadhan-spotlight-title"
                className="font-display text-headline-lg-mobile uppercase !text-surface-light md:text-headline-lg"
              >
                {slide.title} — {slide.priceK}
              </h2>

              <p className="max-w-prose font-body text-body-md text-secondary-soft md:text-body-lg">
                {slide.description}
              </p>

              <div className="flex w-full flex-wrap items-center justify-center gap-2.5 pt-1 md:justify-start">
                {availableHere ? (
                  resolvedItems.map((item) => {
                    const added = justAdded === item.id;
                    const label =
                      resolvedItems.length > 1
                        ? `+ ${item.name.replace("Mie Pedas Lava ", "Varian ")} (${formatRupiahShort(item.price)})`
                        : "TAMBAH KE MEJA";
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAdd(item.id)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-surface-light px-5 py-3 font-label text-label-md text-accent-primary shadow-card transition-colors hover:bg-secondary-soft sm:w-auto"
                      >
                        {added ? (
                          <>
                            <Check className="size-4" aria-hidden /> Masuk Meja
                          </>
                        ) : (
                          <>
                            {resolvedItems.length === 1 ? (
                              <Plus className="size-4" aria-hidden />
                            ) : null}
                            <span>{label}</span>
                          </>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <button
                    type="button"
                    onClick={() => openModal({ kind: "branch" })}
                    className="w-full rounded-lg bg-surface-light px-5 py-3 font-label text-label-md text-accent-primary shadow-card transition-colors hover:bg-secondary-soft sm:w-auto"
                  >
                    Khusus Tanray &amp; Siantan — Ganti Cabang
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % SLIDES.length)}
                  className="rounded-lg border-[1.5px] border-surface-light px-4 py-2.5 font-label text-label-sm text-surface-light transition-colors hover:bg-secondary-hover"
                >
                  {slide.tagText}
                </button>
              </div>

              {/* Dots + Panah */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-2" role="tablist" aria-label="Slide promo">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={i === slideIdx}
                      aria-label={`Tampilkan ${s.title}`}
                      onClick={() => setSlideIdx(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === slideIdx ? "w-6 bg-surface-light" : "w-2 bg-border-warm"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Slide sebelumnya"
                    onClick={() => setSlideIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-surface-light text-accent-primary transition-colors hover:bg-secondary-soft"
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide berikutnya"
                    onClick={() => setSlideIdx((i) => (i + 1) % SLIDES.length)}
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-surface-light text-accent-primary transition-colors hover:bg-secondary-soft"
                  >
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
