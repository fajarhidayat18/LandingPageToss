"use client";

import Image from "next/image";
import { useState } from "react";
import { TOSS_SPACES } from "@/data/spaces";
import { useTossStore } from "@/store/useTossStore";

export function SpacesAccordion() {
  const [activeId, setActiveId] = useState(TOSS_SPACES[0].id);
  const openModal = useTossStore((s) => s.openModal);

  return (
    <section id="suasana" aria-labelledby="suasana-title" className="bg-surface-light py-12 md:py-20">
      <div className="mx-auto flex w-full max-w-toss flex-col gap-6 px-5 md:gap-10 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
          <span className="font-label text-label-sm uppercase tracking-[0.14em] text-secondary">
            RUANG &amp; FASILITAS
          </span>
          <h2
            id="suasana-title"
            className="font-headline text-headline-lg-mobile uppercase text-accent-primary md:text-headline-lg"
          >
            Suasana di TOSS
          </h2>
          <p className="font-body text-body-md text-text-muted md:text-body-lg">
            Dari sudut tenang full AC buat fokus WFC, meja panjang keluarga, area bermain anak,
            teras outdoor berlampu hangat, sampai ruang gathering — pilih suasana favoritmu di TOSS.
          </p>
        </div>

        {/* Desktop: 6 Full-Bleed Horizontal Expanding Photo Strips */}
        <div className="hidden h-[460px] gap-3 md:flex">
          {TOSS_SPACES.map((space) => {
            const isActive = space.id === activeId;
            return (
              <div
                key={space.id}
                onMouseEnter={() => setActiveId(space.id)}
                onClick={() => setActiveId(space.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(space.id);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-card-lg transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? "flex-[4.8] border-2 border-accent-primary shadow-modal"
                    : "flex-[1] border border-border-subtle shadow-card"
                }`}
              >
                <Image
                  src={space.imageUrl}
                  alt={space.imageAlt}
                  fill
                  sizes="(max-width: 1360px) 45vw, 620px"
                  className={`object-cover ${space.objectPosition ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  aria-hidden
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? "bg-gradient-to-t from-accent-active/90 via-accent-active/25 to-transparent"
                      : "bg-accent-active/45"
                  }`}
                />

                {space.badge && isActive ? (
                  <span className="absolute left-4 top-4 rounded-full border border-border-warm bg-secondary-soft px-3 py-1 font-label text-label-sm text-text-warm-dark shadow-card">
                    {space.badge}
                  </span>
                ) : null}

                {isActive ? (
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-surface-light">
                    <div className="max-w-lg">
                      <h3 className="font-headline text-title-lg !text-surface-light md:text-headline-md">
                        {space.title}
                      </h3>
                      <p className="mt-1 font-body text-body-md text-accent-soft">
                        {space.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {space.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-surface-light/25 bg-accent-active/55 px-2.5 py-0.5 font-label text-label-sm text-surface-light backdrop-blur-xs"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal({ kind: "seat" });
                      }}
                      className="shrink-0 rounded-lg bg-surface-light px-4 py-2.5 font-label text-label-md text-accent-primary transition-colors hover:bg-secondary-soft"
                    >
                      Pilih di 3D →
                    </button>
                  </div>
                ) : (
                  <div className="absolute inset-x-0 bottom-4 flex justify-center px-2">
                    <span className="rotate-180 whitespace-nowrap font-label text-label-sm uppercase tracking-wider text-surface-light [writing-mode:vertical-rl]">
                      {space.title}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile: Interactive Vertical Expanding Photo Accordion */}
        <div className="flex flex-col gap-2.5 md:hidden">
          {TOSS_SPACES.map((space) => {
            const isActive = space.id === activeId;
            return (
              <div
                key={space.id}
                onClick={() => setActiveId(space.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(space.id);
                  }
                }}
                className={`relative overflow-hidden rounded-card-lg transition-all duration-300 ${
                  isActive
                    ? "h-64 border-2 border-accent-primary shadow-modal"
                    : "h-20 border border-border-subtle shadow-card"
                }`}
              >
                <Image
                  src={space.imageUrl}
                  alt={space.imageAlt}
                  fill
                  sizes="100vw"
                  className={`object-cover ${space.objectPosition ?? "object-center"}`}
                />
                <div
                  aria-hidden
                  className={`absolute inset-0 ${
                    isActive
                      ? "bg-gradient-to-t from-accent-active/90 via-accent-active/35 to-transparent"
                      : "bg-accent-active/55"
                  }`}
                />

                {space.badge && isActive ? (
                  <span className="absolute left-3 top-3 rounded-full border border-border-warm bg-secondary-soft px-2.5 py-0.5 font-label text-label-sm text-text-warm-dark">
                    {space.badge}
                  </span>
                ) : null}

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-surface-light">
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md !text-surface-light">
                      {space.title}
                    </h3>
                    {isActive ? (
                      <>
                        <p className="mt-0.5 font-body text-xs text-accent-soft">
                          {space.subtitle}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {space.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-surface-light/25 bg-accent-active/55 px-2.5 py-0.5 font-label text-label-sm text-surface-light backdrop-blur-xs"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </div>
                  {isActive ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal({ kind: "seat" });
                      }}
                      className="shrink-0 rounded-lg bg-surface-light px-3 py-1.5 font-label text-label-sm text-accent-primary"
                    >
                      Denah 3D →
                    </button>
                  ) : (
                    <span className="shrink-0 font-label text-label-sm uppercase text-border-warm">
                      Buka
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
