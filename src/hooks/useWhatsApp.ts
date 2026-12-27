"use client";

import { useMemo } from "react";
import { buildTossWhatsAppMessage, buildTossWhatsAppUrl } from "@/lib/whatsapp";
import { bookingIssues, selectBranch, useTossStore } from "@/store/useTossStore";

/** Pesan, URL wa.me, dan daftar kolom yang belum lengkap — selalu sinkron dengan store. */
export function useWhatsApp() {
  const branch = useTossStore(selectBranch);
  const draft = useTossStore((s) => s.bookingDraft);
  const seat3D = useTossStore((s) => s.seat3D);
  const cart = useTossStore((s) => s.cart);

  return useMemo(() => {
    const params = {
      branch,
      customerName: draft.customerName.trim(),
      dateLabel: draft.dateLabel || "-",
      timeSlot: draft.timeSlot || "-",
      guests: draft.guests,
      seat3D,
      cartItems: cart,
    };
    return {
      message: buildTossWhatsAppMessage(params),
      url: buildTossWhatsAppUrl(params),
      issues: bookingIssues(draft),
    };
  }, [branch, draft, seat3D, cart]);
}
