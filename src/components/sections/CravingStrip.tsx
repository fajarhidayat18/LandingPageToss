"use client";

import Image from "next/image";
import type { MenuGroupId } from "@/lib/menuGroups";
import { useTossStore } from "@/store/useTossStore";

const CRAVINGS: Array<{
  label: string;
  imageUrl: string;
  group: MenuGroupId;
  href: string;
}> = [
  {
    label: "Roti Bakar",
    imageUrl: "/menus/robak smoked beef.png",
    group: "roti",
    href: "#atur-meja",
  },
  {
    label: "Nasi Goreng",
    imageUrl: "/menus/nasi goreng sapi.png",
    group: "nasi",
    href: "#atur-meja",
  },
  {
    label: "Nasi Lemak",
    imageUrl: "/menus/nasi lemak rendang.png",
    group: "nasi",
    href: "#atur-meja",
  },
  {
    label: "Mie TOSS",
    imageUrl: "/menus/mie carbonara.png",
    group: "mie",
    href: "#atur-meja",
  },
  {
    label: "Camilan",
    imageUrl: "/menus/singkong goreng.png",
    group: "snacks",
    href: "#atur-meja",
  },
  {
    label: "Kopi & Coklat",
    imageUrl: "/menus/biscoff coffee.png",
    group: "minuman",
    href: "#minuman",
  },
  {
    label: "Es Serut",
    imageUrl: "/menus/shaved ice biscoff.png",
    group: "es",
    href: "#minuman",
  },
];

export function CravingStrip() {
  const setGroup = useTossStore((s) => s.setTableGroup);

  return (
    <section
      aria-labelledby="craving-title"
      className="border-y border-border-subtle bg-surface-light py-6 md:py-8"
    >
      <div className="mx-auto flex w-full max-w-toss flex-col gap-4 px-5 md:flex-row md:items-center md:gap-8 md:px-12">
        <div className="shrink-0">
          <h2
            id="craving-title"
            className="font-headline text-title-lg text-accent-primary md:text-headline-md"
          >
            Lagi pengen…
          </h2>
        </div>

        <div className="no-scrollbar flex flex-1 items-center gap-4 overflow-x-auto pb-1 md:justify-between md:gap-5 md:pb-0">
          {CRAVINGS.map(({ label, imageUrl, group, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setGroup(group)}
              className="group flex shrink-0 flex-col items-center gap-2 rounded-card px-2 py-1 text-center transition-colors hover:bg-secondary-soft/70"
            >
              <span className="relative size-16 overflow-hidden rounded-full border-2 border-border-warm bg-secondary-soft shadow-card md:size-[72px]">
                <Image
                  src={imageUrl}
                  alt={label}
                  fill
                  sizes="72px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </span>
              <span className="font-label text-label-md text-text-primary transition-colors group-hover:text-accent-primary">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
