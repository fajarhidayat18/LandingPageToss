"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Cangkang modal berbasis <dialog> native:
 * - Light-dismiss deklaratif dengan closedby="any" + fallback bounding-box untuk browser
 *   yang belum mendukung HTMLDialogElement.prototype.closedBy (mis. Safari).
 * - Penahanan scroll latar via CSS dialog:modal & dialog::backdrop (overscroll-behavior: contain)
 *   tanpa memutasi overflow body agar tidak menggeser scrollbar atau merusak sticky header/struk.
 */
export function ModalShell({
  open,
  onClose,
  title,
  eyebrow,
  titleId,
  variant = "center",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  titleId: string;
  variant?: "center" | "drawer";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open) return;
    const dlg = ref.current;
    if (!dlg) return;
    if (!dlg.open) dlg.showModal();

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleFallbackBackdropClick = (event: MouseEvent) => {
        if (event.target !== dlg) return;
        const rect = dlg.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          dlg.close();
        }
      };
      dlg.addEventListener("click", handleFallbackBackdropClick);
      return () => {
        dlg.removeEventListener("click", handleFallbackBackdropClick);
      };
    }
  }, [open]);

  if (!open) return null;

  const pos =
    variant === "drawer"
      ? "m-0 ml-auto h-dvh max-h-none w-[min(100vw,440px)] max-w-none rounded-none sm:rounded-l-card-lg"
      : "m-0 mt-auto max-h-[90dvh] w-full max-w-none rounded-t-card-lg sm:m-auto sm:w-[min(94vw,680px)] sm:rounded-card-lg";

  return (
    <dialog
      ref={ref}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={onClose}
      className={`${pos} overflow-hidden border border-border-default bg-surface-light p-0 text-text-primary shadow-modal`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 md:px-6 md:py-5">
          <div className="flex flex-col gap-0.5">
            {eyebrow ? (
              <span className="font-label text-label-sm uppercase text-secondary-hover md:text-label-md">
                {eyebrow}
              </span>
            ) : null}
            <h2
              id={titleId}
              className="font-headline text-title-lg text-accent-primary md:text-headline-md"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup Modal ${title}`}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-accent-primary transition-colors hover:bg-accent-soft"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
}
