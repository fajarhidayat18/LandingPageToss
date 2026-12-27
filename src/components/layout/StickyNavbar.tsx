"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BranchPill } from "@/components/layout/BranchPill";
import { STITCH_IMAGES } from "@/data/stitchImages";
import { useTossStore } from "@/store/useTossStore";

const LINKS = [
  { href: "#beranda", id: "beranda", label: "BERANDA", mobileLabel: "BERANDA" },
  { href: "#atur-meja", id: "atur-meja", label: "ATUR MEJA", mobileLabel: "ATUR MEJA" },
  { href: "#menu", id: "menu", label: "MENU", mobileLabel: "BUKU MENU" },
  { href: "#reservasi", id: "reservasi", label: "CABANG", mobileLabel: "CABANG" },
];

export function StickyNavbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);
  const openModal = useTossStore((s) => s.openModal);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(
      (e): e is HTMLElement => Boolean(e),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const overHero = !scrolled && !drawerOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero
          ? "border-b border-accent-hover/40 bg-accent-active/75 backdrop-blur-md"
          : "border-b border-border-default bg-surface-light/95 shadow-nav backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-toss items-center justify-between gap-2 px-5 md:h-20 md:gap-gutter-lg md:px-12">
        {/* Kiri: Logo Resmi + Wordmark + Chip Cabang (Desktop) */}
        <div className="flex items-center gap-3 md:gap-gutter-md">
          <a href="#beranda" className="group flex shrink-0 items-center gap-2.5 md:gap-3">
            <Image
              src={STITCH_IMAGES.logo}
              alt="Logo Resmi TOSS Cafe"
              width={44}
              height={44}
              priority
              className={`size-9 rounded-lg border object-cover md:size-11 ${
                overHero ? "border-border-warm/70" : "border-border-default"
              }`}
            />
            <div className="flex flex-col">
              <span
                className={`font-title text-label-lg leading-none md:text-title-md ${
                  overHero ? "text-surface-light" : "text-accent-primary"
                }`}
              >
                TOSS Cafe
              </span>
              <span
                className={`font-label text-label-sm uppercase leading-tight md:text-label-md ${
                  overHero ? "text-border-warm" : "text-secondary-hover"
                }`}
              >
                Est. 2015
              </span>
            </div>
          </a>

          <div className="hidden md:block">
            <BranchPill variant="nav" tone={overHero ? "hero" : "light"} />
          </div>
        </div>

        {/* Tengah: Link Navigasi Desktop */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-gutter-xl lg:flex">
          {LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`py-1 font-label text-label-lg transition-colors ${
                  overHero
                    ? isActive
                      ? "border-b-2 border-border-warm text-border-warm"
                      : "text-surface-light/85 hover:text-border-warm"
                    : isActive
                      ? "border-b-2 border-accent-primary text-accent-primary"
                      : "text-text-muted hover:text-accent-primary"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* Kanan: Aksi Desktop (Radius tombol wajib 8px / rounded-lg) */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => openModal({ kind: "seat" })}
            className={`inline-flex items-center justify-center rounded-lg border-[1.5px] px-5 py-2.5 font-label text-label-lg transition-colors ${
              overHero
                ? "border-border-warm/80 bg-transparent text-surface-light hover:bg-accent-primary"
                : "border-accent-primary bg-transparent text-accent-primary hover:bg-accent-soft"
            }`}
          >
            JELAJAH 3D
          </button>
          <a
            href="#reservasi"
            className={`inline-flex items-center justify-center rounded-lg px-6 py-2.5 font-label text-label-lg transition-colors ${
              overHero
                ? "bg-surface-light text-accent-primary hover:bg-secondary-soft"
                : "bg-accent-primary text-surface-light hover:bg-accent-hover active:bg-accent-active"
            }`}
          >
            PESAN MEJA
          </a>
        </div>

        {/* Kanan Mobile: Chip Cabang + Tombol Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="md:hidden">
            <BranchPill variant="nav" tone={overHero ? "hero" : "light"} />
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className={`inline-flex size-10 items-center justify-center rounded-lg border transition-colors ${
              overHero
                ? "border-border-warm/50 bg-accent-primary/80 text-surface-light hover:bg-accent-primary"
                : "border-border-subtle bg-surface-subtle text-accent-primary hover:bg-accent-soft"
            }`}
          >
            {drawerOpen ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      {drawerOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi Mobile"
          className="flex flex-col gap-3 border-t border-border-subtle bg-surface-light px-5 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.id}
                  href={l.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`rounded-lg px-3 py-2 text-center font-label text-label-md transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent-primary"
                      : "bg-surface-subtle text-text-primary hover:bg-accent-soft"
                  }`}
                >
                  {l.mobileLabel}
                </a>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openModal({ kind: "seat" });
              }}
              className="rounded-lg border-[1.5px] border-accent-primary px-3 py-2.5 text-center font-label text-label-md text-accent-primary transition-colors hover:bg-accent-soft"
            >
              JELAJAH 3D
            </button>
            <a
              href="#reservasi"
              onClick={() => setDrawerOpen(false)}
              className="rounded-lg bg-accent-primary px-3 py-2.5 text-center font-label text-label-md text-surface-light transition-colors hover:bg-accent-hover"
            >
              PESAN MEJA
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
