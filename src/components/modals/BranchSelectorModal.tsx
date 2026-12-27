"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ModalShell } from "@/components/ui/ModalShell";
import { BRANCHES } from "@/data/branches";
import { exclusiveMenuNames } from "@/lib/branchInfo";
import { useTossStore } from "@/store/useTossStore";

function BranchSelectorBody({
  initialBranchId,
  onConfirm,
}: {
  initialBranchId: string;
  onConfirm: (branchId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [draftBranchId, setDraftBranchId] = useState(initialBranchId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BRANCHES;
    return BRANCHES.filter((b) => {
      const exclusive = exclusiveMenuNames(b.id).join(" ");
      const hay = `${b.name} ${b.address} ${b.facilities.join(" ")} ${exclusive}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <div className="flex flex-col">
      {/* Input Pencarian (8px radius / rounded-lg) ala Stitch Modal C */}
      <div className="border-b border-border-subtle px-5 py-3.5 md:px-6">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama cabang atau area..."
            aria-label="Cari nama cabang atau area"
            className="w-full rounded-lg border border-border-default bg-surface-light py-2.5 pl-10 pr-4 font-body text-body-md text-text-primary placeholder:text-text-muted focus:border-accent-primary"
          />
        </div>
      </div>

      {/* Grid 2-Kolom Daftar Cabang ala Stitch */}
      <div
        role="radiogroup"
        aria-label="Daftar cabang TOSS Cafe"
        className="grid max-h-[380px] grid-cols-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2 md:gap-4 md:p-6"
      >
        {filtered.length === 0 ? (
          <p className="col-span-full py-6 text-center font-body text-body-md text-text-muted">
            Tidak ada cabang yang cocok dengan “{query}”.
          </p>
        ) : (
          filtered.map((b) => {
            const active = b.id === draftBranchId;
            const exclusive = exclusiveMenuNames(b.id);
            return (
              <button
                key={b.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDraftBranchId(b.id)}
                className={`flex flex-col gap-2.5 rounded-card p-4 text-left transition-colors ${
                  active
                    ? "border-[1.5px] border-accent-primary bg-accent-soft/40"
                    : "border border-border-subtle bg-surface-light hover:border-accent-primary"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-title text-title-md text-accent-primary">
                    {b.name}
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-label text-label-sm text-accent-primary md:text-label-md">
                    Buka Sekarang
                  </span>
                </div>

                <p className="font-body text-body-md text-text-muted">
                  {b.address} • {b.hoursWeekday}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {b.facilities.map((f) => (
                    <span
                      key={f}
                      className={`rounded-full px-2 py-0.5 font-label text-label-sm text-text-primary ${
                        active
                          ? "border border-border-subtle bg-surface-light"
                          : "bg-surface-subtle"
                      }`}
                    >
                      {f.replace("Indoor Full AC / WFC", "Indoor AC/WFC")}
                    </span>
                  ))}
                </div>

                {exclusive.length > 0 ? (
                  <span className="w-fit rounded-full border border-border-warm bg-secondary-soft px-2.5 py-1 font-label text-label-sm text-secondary-hover">
                    Ada {exclusive.join(" & ")}
                  </span>
                ) : null}
              </button>
            );
          })
        )}
      </div>

      {/* Footer Hangat Modal C ala Stitch */}
      <div className="flex flex-col items-stretch justify-between gap-3 border-t border-border-warm bg-secondary-soft px-5 py-4 sm:flex-row sm:items-center md:px-6">
        <p className="font-body text-body-md text-text-warm-dark">
          Pilihan menu &amp; nomor WhatsApp otomatis menyesuaikan cabang terpilih.
        </p>
        <button
          type="button"
          onClick={() => onConfirm(draftBranchId)}
          className="shrink-0 rounded-lg bg-accent-primary px-6 py-2.5 font-label text-label-lg text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active"
        >
          Konfirmasi Cabang
        </button>
      </div>
    </div>
  );
}

export function BranchSelectorModal() {
  const open = useTossStore((s) => s.activeModal?.kind === "branch");
  const close = useTossStore((s) => s.closeModal);
  const selected = useTossStore((s) => s.selectedBranchId);
  const setBranch = useTossStore((s) => s.setBranch);

  return (
    <ModalShell
      open={open}
      onClose={close}
      eyebrow="JARINGAN CABANG TOSS • EST. 2015"
      title="Pilih Cabang Terdekatmu"
      titleId="branch-modal-title"
    >
      {open ? (
        <BranchSelectorBody
          key={selected}
          initialBranchId={selected}
          onConfirm={(id) => {
            setBranch(id);
            close();
          }}
        />
      ) : null}
    </ModalShell>
  );
}
