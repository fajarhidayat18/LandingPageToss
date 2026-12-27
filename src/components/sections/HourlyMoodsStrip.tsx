"use client";

import Image from "next/image";
import { STITCH_IMAGES } from "@/data/stitchImages";
import type { MenuGroupId } from "@/lib/menuGroups";
import { useTossStore } from "@/store/useTossStore";

const MOODS: Array<{
  hours: string;
  title: string;
  caption: string;
  imageUrl: string;
  group: MenuGroupId;
}> = [
  {
    hours: "09:00 – 12:00",
    title: "WFC & Kopi Pagi",
    caption: "Indoor AC + Biscoff Coffee",
    imageUrl: STITCH_IMAGES.spaceIndoorWfc,
    group: "minuman",
  },
  {
    hours: "12:00 – 15:00",
    title: "Makan Siang Hemat",
    caption: "Nasi Lemak & Paket Kenyang",
    imageUrl: "/menus/nasi lemak rendang.png",
    group: "nasi",
  },
  {
    hours: "15:00 – 18:00",
    title: "Es Serut Sore",
    caption: "Shaved Ice & Robak Hangat",
    imageUrl: "/menus/shaved ice biscoff.png",
    group: "es",
  },
  {
    hours: "18:00 – 21:00",
    title: "Kumpul Keluarga",
    caption: "Meja Panjang & Kids Bento",
    imageUrl: STITCH_IMAGES.spaceFamilyGroup,
    group: "spesial",
  },
  {
    hours: "21:00 – 23:00",
    title: "Nongkrong Mie Lava",
    caption: "Indomie Carbonara & Mie Pedas",
    imageUrl: "/menus/mie carbonara.png",
    group: "mie",
  },
];

export function HourlyMoodsStrip() {
  const setTableGroup = useTossStore((s) => s.setTableGroup);

  return (
    <section
      aria-labelledby="hourly-moods-title"
      className="bg-secondary py-12 text-surface-light md:py-16"
    >
      <div className="mx-auto flex w-full max-w-toss flex-col gap-6 px-5 md:gap-8 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-label text-label-sm uppercase text-border-warm md:text-label-md">
              DARI PAGI HINGGA MALAM • #TOSSUPYOURDAY
            </span>
            <h2
              id="hourly-moods-title"
              className="mt-1 font-display text-headline-lg-mobile uppercase !text-surface-light md:text-headline-lg"
            >
              Setiap Jam Punya Cerita.
            </h2>
          </div>
          <span className="hidden font-label text-label-md uppercase text-border-warm md:inline">
            PILIH WAKTU &amp; LIHAT REKOMENDASI MENU →
          </span>
        </div>

        {/* 5 Kartu Mood Berfoto ala Video 00:48–00:52 */}
        <div className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {MOODS.map((m) => (
            <a
              key={m.hours}
              href="#atur-meja"
              onClick={() => setTableGroup(m.group)}
              className="group flex w-56 shrink-0 snap-start flex-col overflow-hidden rounded-card-lg border border-border-warm/60 bg-surface-light shadow-modal md:w-auto"
            >
              <div className="relative h-40 w-full overflow-hidden md:h-44">
                <Image
                  src={m.imageUrl}
                  alt={m.title}
                  fill
                  sizes="(max-width: 768px) 224px, 260px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-accent-active/90 px-2.5 py-1 font-label text-[11px] tabular-nums text-border-warm">
                  {m.hours}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-0.5 bg-surface-light p-3.5 text-accent-primary">
                <h3 className="font-title text-label-lg uppercase text-accent-primary md:text-title-md">
                  {m.title}
                </h3>
                <p className="font-body text-xs text-text-muted">{m.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
