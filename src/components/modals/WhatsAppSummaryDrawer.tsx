"use client";

import { AlertCircle, ArrowUpRight, Minus, Plus, Trash2 } from "lucide-react";
import { ModalShell } from "@/components/ui/ModalShell";
import { formatRupiahShort } from "@/data/menu";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { selectBranch, selectCartTotal, useTossStore } from "@/store/useTossStore";

export function WhatsAppSummaryDrawer() {
  const open = useTossStore((s) => s.activeModal?.kind === "summary");
  const close = useTossStore((s) => s.closeModal);
  const openModal = useTossStore((s) => s.openModal);
  const branch = useTossStore(selectBranch);
  const cart = useTossStore((s) => s.cart);
  const draft = useTossStore((s) => s.bookingDraft);
  const seat = useTossStore((s) => s.seat3D);
  const total = useTossStore(selectCartTotal);
  const setQty = useTossStore((s) => s.setQty);
  const remove = useTossStore((s) => s.removeFromCart);
  const { message, url, issues } = useWhatsApp();

  const goBooking = () => {
    close();
    // beri waktu dialog tertutup sebelum scroll
    requestAnimationFrame(() =>
      document.getElementById("reservasi")?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  return (
    <ModalShell
      open={open}
      onClose={close}
      variant="drawer"
      eyebrow="PRATINJAU WHATSAPP KASIR"
      title="Ringkasan Pesanan"
      titleId="summary-drawer-title"
    >
      <div className="flex flex-col gap-6 p-6">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-text-muted">Cabang</dt>
          <dd className="font-semibold">{branch.name}</dd>
          <dt className="text-text-muted">Nama</dt>
          <dd className="font-semibold">{draft.customerName.trim() || "-"}</dd>
          <dt className="text-text-muted">Jadwal</dt>
          <dd className="font-semibold">
            {draft.dateLabel ? `${draft.dateLabel}, ${draft.timeSlot || "-"} WIB` : "-"}
          </dd>
          <dt className="text-text-muted">Tamu</dt>
          <dd className="font-semibold">{draft.guests} Orang</dd>
          <dt className="text-text-muted">Meja 3D</dt>
          <dd className="font-semibold">
            {seat ? (
              `${seat.zone} (${seat.tableCode})`
            ) : (
              <button
                type="button"
                onClick={() => openModal({ kind: "seat" })}
                className="text-accent-primary underline underline-offset-2"
              >
                Pilih meja di 3D
              </button>
            )}
          </dd>
        </dl>

        <section aria-label="Pre-order menu">
          <h3 className="mb-2 text-base font-bold">Pre-Order Menu</h3>
          {cart.length === 0 ? (
            <p className="rounded-card border border-border-subtle bg-surface-subtle p-4 text-sm">
              Belum ada pre-order — kamu bisa pesan langsung di tempat.
            </p>
          ) : (
            <ul className="divide-y divide-border-subtle rounded-card border border-border-subtle">
              {cart.map((l) => (
                <li key={l.lineId} className="p-3 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold">{l.name}</p>
                      {l.variant ? <p className="text-xs text-text-muted">Rasa: {l.variant}</p> : null}
                      {l.extras?.length ? (
                        <p className="text-xs text-text-muted">+ {l.extras.join(", ")}</p>
                      ) : null}
                      {l.note ? <p className="text-xs text-text-muted">“{l.note}”</p> : null}
                    </div>
                    <span className="shrink-0 font-display font-semibold">
                      Rp {formatRupiahShort(l.unitPrice * l.qty)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Kurangi ${l.name}`}
                      onClick={() => setQty(l.lineId, l.qty - 1)}
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-border-default text-accent-primary hover:bg-accent-soft"
                    >
                      <Minus className="size-3.5" aria-hidden />
                    </button>
                    <span className="min-w-5 text-center font-display font-bold">{l.qty}</span>
                    <button
                      type="button"
                      aria-label={`Tambah ${l.name}`}
                      onClick={() => setQty(l.lineId, l.qty + 1)}
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-border-default text-accent-primary hover:bg-accent-soft"
                    >
                      <Plus className="size-3.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      aria-label={`Hapus ${l.name}`}
                      onClick={() => remove(l.lineId)}
                      className="ml-auto inline-flex size-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-subtle"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 flex items-baseline justify-between">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.08em]">
              Estimasi total
            </span>
            <span className="font-display text-xl font-extrabold text-accent-primary">
              Rp {formatRupiahShort(total)}
            </span>
          </p>
        </section>

        <section aria-label="Pratinjau pesan WhatsApp">
          <h3 className="mb-2 text-base font-bold">Pratinjau Pesan WhatsApp</h3>
          <pre
            tabIndex={0}
            className="max-h-64 overflow-auto whitespace-pre-wrap rounded-card border border-border-warm bg-secondary-soft p-4 font-sans text-sm text-text-warm-dark"
          >
            {message}
          </pre>
        </section>

        {issues.length > 0 ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-card border border-border-warm bg-secondary-soft p-4 text-sm text-text-warm-dark"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">Lengkapi dulu: {issues.join(", ")}.</p>
              <button
                type="button"
                onClick={goBooking}
                className="mt-1 font-semibold underline underline-offset-2"
              >
                Ke formulir reservasi
              </button>
            </div>
          </div>
        ) : null}

        <div className="sticky bottom-0 -mx-6 -mb-6 border-t border-border-subtle bg-surface-light p-6">
          {issues.length === 0 ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-primary px-6 py-3 font-display text-sm font-semibold text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active"
            >
              KIRIM VIA WHATSAPP <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-lg bg-surface-subtle px-6 py-3 font-display text-sm font-semibold text-text-muted"
            >
              KIRIM VIA WHATSAPP
            </button>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
