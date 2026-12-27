"use client";

import Image from "next/image";
import { BRANCHES } from "@/data/branches";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { selectBranch, useTossStore } from "@/store/useTossStore";

export function HeritageFooter() {
  const activeBranch = useTossStore(selectBranch);
  const setBranch = useTossStore((s) => s.setBranch);
  const openModal = useTossStore((s) => s.openModal);

  return (
    <footer
      id="cabang"
      aria-labelledby="footer-heading"
      className="mx-auto w-full max-w-toss px-5 pb-8 md:px-12 md:pb-12"
    >
      <div className="flex flex-col gap-6 rounded-card-lg bg-accent-active p-6 text-surface-light shadow-modal md:gap-10 md:p-12">
        {/* Baris Atas: Logo Resmi + Tagline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-accent-hover pb-4 md:gap-6 md:pb-8">
          <div className="flex items-center gap-3 md:gap-4">
            <Image
              src={STITCH_IMAGES.logo}
              alt="Logo Resmi TOSS Cafe"
              width={56}
              height={56}
              className="size-11 rounded-lg border border-border-warm object-cover md:size-14"
            />
            <div>
              <h2
                id="footer-heading"
                className="font-headline text-title-lg !text-surface-light md:text-headline-md"
              >
                Tos Dulu, Baru Nongkrong!
              </h2>
              <span className="font-label text-label-md text-border-warm md:text-label-lg">
                #TOSSupyourday
              </span>
            </div>
          </div>
        </div>

        {/* 2x2 Mobile / 4-Col Desktop Grid ala Stitch */}
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-gutter-xl">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <h3 className="mb-0.5 font-label text-label-sm uppercase !text-border-warm md:mb-1 md:text-label-md">
              LOKASI CABANG
            </h3>
            {BRANCHES.slice(0, 4).map((b) => {
              const isCurrent = b.id === activeBranch.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBranch(b.id)}
                  className={`text-left font-body text-body-md transition-colors hover:text-border-warm ${
                    isCurrent ? "font-semibold text-border-warm" : "text-surface-light"
                  }`}
                >
                  {b.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => openModal({ kind: "branch" })}
              className="mt-1 text-left font-label text-label-md text-border-warm underline underline-offset-2"
            >
              Lihat Semua Cabang ({BRANCHES.length}) →
            </button>
          </div>

          <div className="flex flex-col gap-1.5 md:gap-2">
            <h3 className="mb-0.5 font-label text-label-sm uppercase !text-border-warm md:mb-1 md:text-label-md">
              JAM OPERASIONAL
            </h3>
            <span className="font-body text-body-md">
              Sen – Jum: {activeBranch.hoursWeekday.replace(" WIB", "")}
            </span>
            <span className="font-body text-body-md">
              Sab – Min: {activeBranch.hoursWeekend.replace(" WIB", "")}
            </span>
            <span className="font-body text-body-md text-accent-soft">
              Nyaman Buat WFC • Wi-Fi Kencang
            </span>
          </div>

          <div className="flex flex-col gap-1.5 md:gap-2">
            <h3 className="mb-0.5 font-label text-label-sm uppercase !text-border-warm md:mb-1 md:text-label-md">
              MEDIA SOSIAL
            </h3>
            <a
              href={`https://instagram.com/${activeBranch.instagramHandle ?? "tosscafe.id"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md hover:text-border-warm"
            >
              Instagram @{activeBranch.instagramHandle ?? "tosscafe.id"}
            </a>
            <a
              href="https://tiktok.com/@tosscafe.id"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md hover:text-border-warm"
            >
              TikTok @tosscafe.id
            </a>
            <a
              href={`https://wa.me/${activeBranch.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md hover:text-border-warm"
            >
              WhatsApp {activeBranch.name.replace("TOSS ", "")}
            </a>
          </div>

          <div className="flex flex-col gap-1.5 md:gap-2">
            <h3 className="mb-0.5 font-label text-label-sm uppercase !text-border-warm md:mb-1 md:text-label-md">
              NAVIGASI
            </h3>
            <a href="#beranda" className="font-body text-body-md hover:text-border-warm">
              Beranda
            </a>
            <a href="#atur-meja" className="font-body text-body-md hover:text-border-warm">
              Atur Meja
            </a>
            <a href="#menu" className="font-body text-body-md hover:text-border-warm">
              Buku Menu
            </a>
            <button
              type="button"
              onClick={() => openModal({ kind: "seat" })}
              className="text-left font-body text-body-md hover:text-border-warm"
            >
              Jelajah 3D
            </button>
            <a href="#reservasi" className="font-body text-body-md hover:text-border-warm">
              Pesan Meja
            </a>
          </div>
        </div>

        {/* Baris Bawah */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-accent-hover pt-4 font-body text-label-md text-accent-soft md:pt-6 md:text-body-md">
          <span>© 2026 TOSS Cafe • Est. 2015 • 100% Halal</span>
          <span>#TOSSupyourday</span>
        </div>
      </div>
    </footer>
  );
}
