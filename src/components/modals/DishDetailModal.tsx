"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import { MenuBadgePill } from "@/components/ui/MenuBadges";
import { ModalShell } from "@/components/ui/ModalShell";
import {
  EXTRAS,
  formatRupiahShort,
  getExtraPortionOptions,
  getMenuItemById,
  isAvailableAtBranch,
  isSoldOutAtBranch,
} from "@/data/menu";
import { CATEGORY_ICON } from "@/lib/categoryMeta";
import { CATEGORY_DISPLAY_ID, publicNote } from "@/lib/menuDisplay";
import { selectBranch, useTossStore } from "@/store/useTossStore";
import type { MenuItem } from "@/types/toss";

const NOTE_MAX = 120;

function DishForm({ item }: { item: MenuItem }) {
  const uid = useId();
  const branch = useTossStore(selectBranch);
  const addToCart = useTossStore((s) => s.addToCart);
  const close = useTossStore((s) => s.closeModal);
  const openBranch = useTossStore((s) => s.openModal);

  const [variant, setVariant] = useState<string | undefined>(undefined);
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  const Icon = CATEGORY_ICON[item.category];
  const unavailable = !isAvailableAtBranch(item, branch.id);
  const soldOut = isSoldOutAtBranch(item, branch.id);
  const needsVariant = Boolean(item.variants?.length) && !variant;
  const blocked = unavailable || soldOut || needsVariant;

  const extrasTotal = extraIds.reduce((sum, key) => {
    const [id, p] = key.split("@");
    const e = EXTRAS.find((x) => x.id === id);
    return sum + (p ? Number(p) : (e?.price ?? 0));
  }, 0);
  const total = (item.price + extrasTotal) * qty;
  const note2 = publicNote(item);
  const sortedExtras = [...EXTRAS].sort(
    (a, b) =>
      Number(b.suggestedFor.includes(item.builderTab)) -
      Number(a.suggestedFor.includes(item.builderTab)),
  );

  const toggle = (key: string, id: string) =>
    setExtraIds((cur) => {
      if (cur.includes(key)) return cur.filter((k) => k !== key);
      // Satu extra hanya satu pilihan harga (mis. Pangsit 2k ATAU 4k).
      return [...cur.filter((k) => k.split("@")[0] !== id), key];
    });

  const submit = () => {
    if (blocked) return;
    const ok = addToCart({ menuId: item.id, qty, variant, extraIds, note });
    if (ok) close();
  };

  return (
    <div className="flex flex-col gap-6 p-5 md:p-6">
      <div className="flex items-start gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-card border border-border-warm bg-secondary-soft">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-secondary-hover">
            <Icon className="size-3.5" aria-hidden />
            <p className="font-label text-label-sm uppercase md:text-label-md">
              {CATEGORY_DISPLAY_ID[item.category]}
            </p>
          </div>
          <p className="mt-1 font-headline text-headline-md tabular-nums text-accent-primary">
            Rp {formatRupiahShort(item.price)}
          </p>
          <p className="mt-1.5 font-body text-body-md text-text-muted">
            {item.description}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {item.badges?.map((b) => <MenuBadgePill key={b} badge={b} />)}
            {note2 ? <span className="font-body text-xs text-text-muted">{note2}</span> : null}
          </div>
        </div>
      </div>

      {unavailable || soldOut ? (
        <div role="status" className="rounded-card border border-border-subtle bg-surface-subtle p-4 text-sm">
          {soldOut
            ? `Maaf, menu ini sedang HABIS di ${branch.name}.`
            : `Menu ini khusus cabang lain dan tidak tersedia di ${branch.name}.`}{" "}
          {unavailable ? (
            <button
              type="button"
              onClick={() => openBranch({ kind: "branch" })}
              className="font-semibold text-accent-primary underline underline-offset-2"
            >
              Ganti cabang
            </button>
          ) : null}
        </div>
      ) : null}

      {item.variants?.length ? (
        <fieldset>
          <legend className="font-display text-sm font-bold text-text-primary">
            Pilihan varian <span className="font-normal text-text-muted">(wajib)</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.variants.map((v) => (
              <label
                key={v}
                className={`cursor-pointer rounded-full border px-4 py-2 font-display text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring ${
                  variant === v
                    ? "border-accent-primary bg-accent-soft text-accent-primary"
                    : "border-border-default bg-surface-light text-text-primary hover:bg-accent-soft"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-variant`}
                  value={v}
                  checked={variant === v}
                  onChange={() => setVariant(v)}
                  className="sr-only"
                />
                {v}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="font-display text-sm font-bold text-text-primary">
          Pilihan Tambahan &amp; Topping <span className="font-normal text-text-muted">(opsional)</span>
        </legend>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {sortedExtras.flatMap((x) => {
            const options = getExtraPortionOptions(x);
            const hasMultiPortion = Boolean(x.portionOptions?.length);
            const isSuggested = x.suggestedFor.includes(item.builderTab);
            return options.map((opt) => {
              const key = hasMultiPortion ? `${x.id}@${opt.price}` : x.id;
              const checked = extraIds.includes(key);
              const label = hasMultiPortion ? `${x.name} (${opt.label})` : x.name;
              return (
                <li key={key}>
                  <label
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring ${
                      checked
                        ? "border-accent-primary bg-accent-soft"
                        : "border-border-subtle bg-surface-light hover:bg-accent-soft"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(key, x.id)}
                        className="size-4 shrink-0 accent-accent-primary"
                      />
                      <span className="truncate">{label}</span>
                      {isSuggested ? (
                        <span className="shrink-0 rounded-full border border-border-warm bg-secondary-soft px-1.5 py-0.5 font-label text-[10px] text-text-warm-dark">
                          Cocok
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 font-display font-semibold tabular-nums text-accent-primary">
                      +{formatRupiahShort(opt.price)}
                    </span>
                  </label>
                </li>
              );
            });
          })}
        </ul>
      </fieldset>

      <div>
        <label htmlFor={`${uid}-note`} className="font-display text-sm font-bold text-text-primary">
          Catatan <span className="font-normal text-text-muted">(opsional)</span>
        </label>
        <textarea
          id={`${uid}-note`}
          value={note}
          maxLength={NOTE_MAX}
          rows={2}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Contoh: tidak pakai sambal, pedas sedang"
          className="mt-2 w-full resize-none rounded-lg border border-border-default bg-surface-light px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-2 focus:outline-offset-0 focus:outline-focus-ring"
        />
        <p className="mt-1 text-right text-xs text-text-muted">
          {note.length}/{NOTE_MAX}
        </p>
      </div>

      <div className="sticky bottom-0 -mx-6 -mb-6 flex items-center gap-4 border-t border-border-subtle bg-surface-light px-6 py-4">
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            aria-label="Kurangi jumlah"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default text-accent-primary hover:bg-accent-soft"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="min-w-6 text-center font-display font-bold" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Tambah jumlah"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border-default text-accent-primary hover:bg-accent-soft"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
        <button
          type="button"
          disabled={blocked}
          onClick={submit}
          className="flex-1 rounded-lg bg-accent-primary px-5 py-3 font-display text-sm font-semibold text-surface-light transition-colors hover:bg-accent-hover active:bg-accent-active disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-text-muted"
        >
          {needsVariant ? "Pilih varian dulu" : `Tambah ke Meja • Rp ${formatRupiahShort(total)}`}
        </button>
      </div>
    </div>
  );
}

export function DishDetailModal() {
  const modal = useTossStore((s) => s.activeModal);
  const close = useTossStore((s) => s.closeModal);
  const item = modal?.kind === "dish" ? getMenuItemById(modal.menuId) : undefined;

  return (
    <ModalShell
      open={Boolean(item)}
      onClose={close}
      eyebrow="DETAIL MENU & TOPPING"
      title={item?.name ?? "Detail Menu"}
      titleId="dish-modal-title"
    >
      {item ? <DishForm key={item.id} item={item} /> : null}
    </ModalShell>
  );
}
