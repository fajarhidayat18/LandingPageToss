"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { formatRupiahShort, getHeroBestsellers } from "@/data/menu";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { CATEGORY_DISPLAY_ID } from "@/lib/menuDisplay";
import { useTossStore } from "@/store/useTossStore";

const HERO_ITEMS = getHeroBestsellers();
const COUNT = HERO_ITEMS.length;
const SLICE = 360 / COUNT;
const ORBIT_RADIUS = 35; // % dari lebar meja putar

const TASTE_CALLOUTS: Record<string, string[]> = {
  "robak-rendang-cheese": [
    "Rendang Sapi Empuk",
    "Lelehan Keju Gurih",
    "Roti Bakar Tebal",
  ],
  "nasi-goreng-extra-sapi-asap": [
    "Ekstra Sapi Asap",
    "Aroma Masakan Hangat",
    "Porsi Mantap",
  ],
  "nasi-lemak-rendang": [
    "Santan & Pandan Wangi",
    "Rendang Kaya Rempah",
    "Sambal & Teri Renyah",
  ],
  "roti-canai-rendang": [
    "Special Ramadhan",
    "Canai Berlapis Renyah",
    "Cocolan Rendang Gurih",
  ],
  "indomie-carbonara": [
    "Saus Carbonara Creamy",
    "Keju Gurih Lembut",
    "Favorit Nongkrong",
  ],
  "biscoff-cheese-cake-shaved-ice": [
    "Es Serut Selembut Salju",
    "Crumble Lotus Biscoff",
    "Saus Cheesecake",
  ],
};

export function HeroRotatingPlatter() {
  const [step, setStep] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const reduced = usePrefersReducedMotion();
  const openModal = useTossStore((s) => s.openModal);

  const playing = !userPaused && !hover && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setStep((s) => s + 1);
    }, 4600);
    return () => clearInterval(t);
  }, [playing]);

  const idx = ((step % COUNT) + COUNT) % COUNT;
  const active = HERO_ITEMS[idx];
  const progressPct = ((idx + 1) / COUNT) * 100;
  const callouts = TASTE_CALLOUTS[active.id] ?? [
    "100% Halal",
    "Racikan Dapur TOSS",
    "Saji Hangat",
  ];

  const jumpTo = (targetIdx: number) => {
    const diff = (((targetIdx - idx) % COUNT) + COUNT) % COUNT;
    if (diff === 0) return;
    setStep((s) => s + (diff <= COUNT / 2 ? diff : diff - COUNT));
  };

  return (
    <section
      id="beranda"
      aria-roledescription="carousel"
      aria-label="Menu unggulan TOSS Cafe"
      className="relative overflow-hidden bg-accent-active pt-24 pb-8 text-surface-light md:pt-28 md:pb-12 lg:min-h-[88svh] lg:py-0"
    >
      {/* Latar cincin konsentris halus di sisi kanan */}
      <div
        aria-hidden
        className="toss-concentric-rings pointer-events-none absolute -right-40 top-1/2 hidden size-[960px] -translate-y-1/2 opacity-45 lg:block"
      />

      <div className="relative mx-auto grid w-full max-w-toss grid-cols-1 items-center gap-6 px-5 md:px-12 lg:min-h-[88svh] lg:grid-cols-12 lg:gap-8 lg:pt-20">
        {/* Kolom Kiri: Tipografi Editorial & CTA */}
        <div className="relative z-20 flex flex-col items-start gap-4 lg:col-span-5 lg:py-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-warm/50 bg-accent-primary/80 px-3.5 py-1.5 font-label text-label-sm uppercase text-border-warm md:text-label-md">
            <span>{CATEGORY_DISPLAY_ID[active.category]}</span>
            <span aria-hidden>•</span>
            <span>EST. 2015</span>
          </span>

          <div className="min-h-[82px] md:min-h-[126px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={active.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-display-lg-mobile uppercase !text-surface-light text-balance md:text-display-lg"
              >
                {active.name}
              </motion.h1>
            </AnimatePresence>
          </div>

          <p
            aria-live={playing ? "off" : "polite"}
            className="max-w-prose font-body text-body-md text-accent-soft text-pretty md:text-body-lg"
          >
            {active.description}
          </p>

          {/* Garis tipis pemisah ala video referensi */}
          <div className="h-px w-full max-w-md bg-accent-hover/80" aria-hidden />

          {/* Harga + CTA Utama */}
          <div className="flex w-full flex-wrap items-center justify-between gap-3 md:w-auto md:justify-start md:gap-gutter-lg">
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase text-border-warm">
                Mulai Dari
              </span>
              <span className="font-headline text-headline-md tabular-nums text-surface-light">
                Rp {formatRupiahShort(active.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => openModal({ kind: "dish", menuId: active.id })}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface-light px-5 py-3 font-label text-label-lg text-accent-primary shadow-modal transition-colors hover:bg-secondary-soft md:px-7 md:py-3.5"
            >
              <span>LIHAT DETAIL MENU</span>
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>

          {/* Progress Bar + Tab & Kontrol Putar */}
          <div className="flex w-full max-w-md flex-col gap-2.5 pt-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md tabular-nums text-accent-soft">
                {String(idx + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")} Menu Andalan
              </span>
              <span className="font-label text-label-sm uppercase text-border-warm">
                100% Halal • #TOSSupyourday
              </span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-accent-primary">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full rounded-full bg-border-warm transition-all duration-500"
              />
            </div>

            <div className="mt-0.5 flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Pilih menu unggulan"
                className="flex items-center gap-1.5"
              >
                {HERO_ITEMS.map((it, i) => (
                  <button
                    key={it.id}
                    type="button"
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={`Tampilkan ${it.name}`}
                    onClick={() => jumpTo(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === idx
                        ? "w-7 bg-border-warm"
                        : "w-2 bg-accent-hover hover:bg-surface-light/70"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Menu sebelumnya"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-accent-hover bg-accent-primary/70 text-surface-light transition-colors hover:border-border-warm hover:bg-accent-primary"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label="Menu berikutnya"
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-accent-hover bg-accent-primary/70 text-surface-light transition-colors hover:border-border-warm hover:bg-accent-primary"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label={userPaused ? "Putar otomatis" : "Jeda putaran otomatis"}
                  onClick={() => setUserPaused((p) => !p)}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-accent-hover bg-accent-primary/70 text-surface-light transition-colors hover:border-border-warm hover:bg-accent-primary"
                >
                  {userPaused || reduced ? (
                    <Play className="size-4" aria-hidden />
                  ) : (
                    <Pause className="size-4" aria-hidden />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Giant Oversized Lazy-Susan Turntable + Callout Rasa (00:03–00:10) */}
        <div
          className="relative flex h-[340px] items-start justify-center sm:h-[420px] lg:col-span-7 lg:h-[640px] lg:items-center lg:justify-start"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {/* Callout Bahan / Rasa yang memancar di samping piring aktif (Desktop) */}
          <AnimatePresence mode="wait">
            <motion.ul
              key={active.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-label={`Sorotan rasa ${active.name}`}
              className="pointer-events-none absolute left-[255px] top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3.5 xl:flex"
            >
              {callouts.map((label, ci) => (
                <li
                  key={label}
                  style={{ marginLeft: ci === 1 ? "18px" : "0px" }}
                  className="flex items-center gap-2"
                >
                  <span className="size-2 rounded-full bg-border-warm shadow-card" />
                  <span className="h-px w-8 border-t border-dashed border-border-warm/80" />
                  <span className="whitespace-nowrap rounded-lg border border-border-warm/60 bg-accent-active/90 px-3 py-1 font-label text-label-sm text-surface-light shadow-card backdrop-blur-sm">
                    {label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          {/* Meja Putar Raksasa: 12 o'clock pada Mobile, -90deg (9 o'clock) pada Desktop */}
          <div className="relative mt-4 size-[470px] shrink-0 sm:size-[580px] lg:mt-0 lg:size-[760px] lg:translate-x-[8%] xl:size-[820px]">
            <div className="size-full lg:-rotate-90">
              <div
                style={{
                  transform: `rotate(${-step * SLICE}deg)`,
                  transition: reduced
                    ? "none"
                    : "transform 850ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="relative size-full rounded-full border-4 border-border-warm/80 bg-secondary-soft shadow-modal"
              >
                {/* Tekstur Meja Kayu Bulat */}
                <Image
                  src={STITCH_IMAGES.woodenTable}
                  alt="Meja kayu putar TOSS Cafe"
                  fill
                  priority
                  sizes="(max-width: 768px) 580px, 820px"
                  className="rounded-full object-cover opacity-95"
                />

                {/* Teks Melingkar Halus di Tengah Meja Kayu */}
                <svg
                  viewBox="0 0 400 400"
                  aria-hidden
                  className="pointer-events-none absolute inset-[22%] size-[56%] opacity-35"
                >
                  <defs>
                    <path
                      id="toss-turntable-ring"
                      d="M 200, 200 m -148, 0 a 148,148 0 1,1 296,0 a 148,148 0 1,1 -296,0"
                    />
                  </defs>
                  <text
                    fill="#2b1c08"
                    fontSize="14"
                    fontWeight="700"
                    letterSpacing="5.2"
                  >
                    <textPath href="#toss-turntable-ring">
                      TOSS CAFE • EST. 2015 • #TOSSUPYOURDAY • ROBAK &amp; KOPI •
                    </textPath>
                  </text>
                </svg>

                {/* 6 Piring Menu Asli dari public/menus/*.png */}
                {HERO_ITEMS.map((it, i) => {
                  const angle = (i * SLICE * Math.PI) / 180;
                  const isActive = i === idx;
                  return (
                    <div
                      key={it.id}
                      style={{
                        left: `${Number((50 + ORBIT_RADIUS * Math.sin(angle)).toFixed(2))}%`,
                        top: `${Number((50 - ORBIT_RADIUS * Math.cos(angle)).toFixed(2))}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                        isActive ? "z-20" : "z-10"
                      }`}
                    >
                      <div
                        style={{
                          transform: `rotate(${step * SLICE}deg)`,
                          transition: reduced
                            ? "none"
                            : "transform 850ms cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                      >
                        <div className="lg:rotate-90">
                          <button
                            type="button"
                            onClick={() =>
                              isActive
                                ? openModal({ kind: "dish", menuId: it.id })
                                : jumpTo(i)
                            }
                            aria-label={
                              isActive
                                ? `Lihat detail ${it.name} (${formatRupiahShort(it.price)})`
                                : `Putar ke ${it.name}`
                            }
                            className={`group relative block rounded-full transition-transform duration-500 ${
                              isActive
                                ? "size-36 scale-115 sm:size-44 lg:size-56"
                                : "size-24 opacity-90 hover:scale-105 sm:size-28 lg:size-36"
                            }`}
                          >
                            {/* 3 Cincin Sorotan Konsentris untuk Piring Aktif */}
                            {isActive ? (
                              <>
                                <span
                                  aria-hidden
                                  className="pointer-events-none absolute -inset-3 rounded-full border-2 border-secondary/80"
                                />
                                <span
                                  aria-hidden
                                  className="pointer-events-none absolute -inset-6 rounded-full border border-border-warm/65"
                                />
                              </>
                            ) : null}

                            <span
                              className={`relative block size-full overflow-hidden rounded-full border-4 bg-surface-light shadow-modal ${
                                isActive
                                  ? "border-surface-light"
                                  : "border-border-warm/80"
                              }`}
                            >
                              <Image
                                src={it.imageUrl}
                                alt={it.name}
                                fill
                                priority={isActive}
                                sizes="(max-width: 768px) 180px, 240px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            </span>

                            {/* Pin Harga pada Piring */}
                            <span
                              className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-label text-label-sm tabular-nums shadow-card ${
                                isActive
                                  ? "border-border-warm bg-accent-primary text-surface-light"
                                  : "border-border-warm bg-surface-light text-accent-primary"
                              }`}
                            >
                              {formatRupiahShort(it.price)}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
