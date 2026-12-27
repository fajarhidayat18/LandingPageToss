"use client";

import { ArrowLeftRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { STITCH_IMAGES } from "@/data/stitchImages";

const TOP_WORDS = [
  "ROBAK HANGAT",
  "DAPUR HANGAT",
  "BISCOFF COFFEE",
  "SHAVED ICE",
  "#TOSSUPYOURDAY",
];

const BOTTOM_WORDS = [
  "SEJAK 2015",
  "100% HALAL",
  "91 MENU AUTENTIK",
  "MULTI CABANG",
  "TOS DULU BARU NONGKRONG",
];

function GiantMarqueeRow({
  words,
  reverse = false,
}: {
  words: string[];
  reverse?: boolean;
}) {
  const track = (hidden = false) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {words.map((w, i) => (
        <li
          key={w}
          className={`whitespace-nowrap px-4 font-display text-4xl uppercase tracking-tight sm:text-5xl md:px-6 md:text-7xl ${
            i % 2 === 0 ? "toss-text-outline" : "text-accent-primary"
          }`}
        >
          {w} •
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-hidden
      className="toss-marquee flex select-none overflow-hidden py-1.5 md:py-2"
    >
      <div
        className={`flex w-max ${
          reverse ? "toss-marquee-track-reverse" : "toss-marquee-track"
        }`}
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

export function DualCraftSlider() {
  const [split, setSplit] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(85, Math.max(15, Math.round(pct))));
  };

  return (
    <section
      aria-labelledby="dual-craft-title"
      className="overflow-hidden bg-surface-light py-10 md:py-16"
    >
      {/* Marquee Tipografi Raksasa Atas (00:53–00:57) */}
      <GiantMarqueeRow words={TOP_WORDS} />

      <div className="mx-auto my-4 w-full max-w-toss px-5 md:my-6 md:px-12">
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("a, input")) return;
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="relative h-[400px] select-none overflow-hidden rounded-card-lg border border-border-default shadow-modal md:h-[500px]"
        >
          {/* Sisi Kanan (Dingin): Kopi & Es Serut */}
          <Image
            src={STITCH_IMAGES.splitColdCoffeeIce}
            alt="Kopi dan Es Serut TOSS Cafe"
            fill
            sizes="(max-width: 1360px) 100vw, 1264px"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-active/80 via-transparent to-accent-active/35"
          />
          <span className="pointer-events-none absolute bottom-16 right-4 font-display text-headline-lg-mobile uppercase text-surface-light drop-shadow-sm md:bottom-8 md:right-8 md:text-display-lg">
            ES &amp; KOPI
          </span>

          {/* Sisi Kiri (Panas, di-clip responsif): Robak & Dapur */}
          <div
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="absolute inset-0 overflow-hidden"
          >
            <Image
              src={STITCH_IMAGES.splitHotRobakKitchen}
              alt="Robak dan Hidangan Dapur TOSS Cafe"
              fill
              sizes="(max-width: 1360px) 100vw, 1264px"
              className="object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-active/80 via-transparent to-accent-active/35"
            />
            <span className="pointer-events-none absolute bottom-16 left-4 font-display text-headline-lg-mobile uppercase text-border-warm drop-shadow-sm md:bottom-8 md:left-8 md:text-display-lg">
              ROBAK &amp; DAPUR
            </span>
          </div>

          {/* Lencana Judul Tengah Atas */}
          <div className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 md:top-6">
            <h2
              id="dual-craft-title"
              className="whitespace-nowrap rounded-full border border-border-warm bg-accent-active/90 px-4 py-1.5 font-label text-label-sm uppercase !text-surface-light shadow-modal md:px-5 md:py-2 md:text-label-md"
            >
              Dua Racikan. Satu Meja.
            </h2>
          </div>

          {/* Garis Pembatas & Handle Poseidon (#173A5E) */}
          <div
            aria-hidden
            style={{ left: `${split}%` }}
            className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 cursor-ew-resize bg-surface-light"
          >
            <div className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface-light bg-accent-primary text-surface-light shadow-modal md:size-12">
              <ArrowLeftRight className="size-4 md:size-5" />
            </div>
          </div>

          {/* CTA Ringkas Mengambang Tengah Bawah */}
          <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 md:bottom-7">
            <a
              href="#reservasi"
              className="inline-flex whitespace-nowrap rounded-lg bg-surface-light px-5 py-2.5 font-label text-label-md text-accent-primary shadow-modal transition-colors hover:bg-secondary-soft md:px-6 md:py-3 md:text-label-lg"
            >
              PESAN MEJA VIA WHATSAPP
            </a>
          </div>

          {/* Kontrol Keyboard Aksesibel */}
          <label htmlFor="dual-craft-range" className="sr-only">
            Geser perbandingan Robak &amp; Dapur dan Kopi &amp; Es Serut
          </label>
          <input
            id="dual-craft-range"
            type="range"
            min={15}
            max={85}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="sr-only"
          />
        </div>
      </div>

      {/* Marquee Tipografi Raksasa Bawah (arah berlawanan) */}
      <GiantMarqueeRow words={BOTTOM_WORDS} reverse />
    </section>
  );
}
