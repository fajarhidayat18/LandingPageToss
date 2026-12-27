"use client";

import { MapPin, Store } from "lucide-react";
import { selectBranch, useTossStore } from "@/store/useTossStore";

/**
 * Chip pemicu modal Pilih Cabang:
 * - variant="nav" + tone="hero": kontras tinggi di atas Hero Poseidon gelap
 * - variant="nav" + tone="light": pill biru lembut (#DDE8F3) di StickyNavbar solid
 * - variant="builder": pill Soft Mist (#F4F3F6) di Atur Mejamu Sendiri
 */
export function BranchPill({
  variant = "nav",
  tone = "light",
  className = "",
}: {
  variant?: "nav" | "builder";
  tone?: "light" | "hero";
  className?: string;
}) {
  const branch = useTossStore(selectBranch);
  const openModal = useTossStore((s) => s.openModal);
  const shortName = branch.name.replace("TOSS ", "");

  if (variant === "builder") {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openModal({ kind: "branch" })}
        className={`inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-light px-3.5 py-2 font-label text-label-md text-accent-primary transition-colors hover:border-accent-primary md:px-4 md:text-label-lg ${className}`}
      >
        <Store className="size-4 shrink-0 text-accent-primary" aria-hidden />
        <span>
          <span className="hidden sm:inline">Cabang Aktif: </span>
          <span className="sm:hidden">Cabang: </span>
          {shortName} ▾
        </span>
      </button>
    );
  }

  const navToneCls =
    tone === "hero"
      ? "border-border-warm/60 bg-accent-primary/80 text-surface-light hover:border-border-warm hover:bg-accent-primary"
      : "border-border-default bg-accent-soft text-accent-primary hover:border-accent-primary";

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openModal({ kind: "branch" })}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-label text-label-md transition-colors md:px-4 ${navToneCls} ${className}`}
    >
      <MapPin className="size-3.5 shrink-0" aria-hidden />
      <span>
        <span className="hidden sm:inline">Cabang: </span>
        {shortName} ▾
      </span>
    </button>
  );
}
