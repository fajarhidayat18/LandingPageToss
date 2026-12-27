import type { Branch, Seat3DSelection } from "@/types/toss";

export interface TossWhatsAppParams {
  branch: Branch;
  customerName: string;
  dateLabel: string;
  timeSlot: string;
  guests: number;
  seat3D?: Seat3DSelection;
  cartItems: Array<{
    name: string;
    qty: number;
    unitPrice: number;
    variant?: string;
    extras?: string[];
    note?: string;
  }>;
}

/** Teks pesan WhatsApp (tanpa encoding) — dipakai untuk pratinjau & URL. */
export function buildTossWhatsAppMessage(params: TossWhatsAppParams): string {
  const { branch, customerName, dateLabel, timeSlot, guests, seat3D, cartItems } =
    params;

  const total = cartItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const itemLines = cartItems.length
    ? cartItems
        .map((item) => {
          const detail = [
            item.variant ? `Varian: ${item.variant}` : "",
            item.extras?.length ? `+ ${item.extras.join(", ")}` : "",
            item.note ? `(${item.note})` : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `• ${item.qty}x ${item.name}${detail ? ` [${detail}]` : ""} — Rp ${(
            (item.unitPrice * item.qty) /
            1000
          ).toFixed(0)}k`;
        })
        .join("\n")
    : "• (Pesan menu langsung di tempat)";

  return [
    `Halo *${branch.name}*! 👋 #TOSSupyourday`,
    `Saya ingin reservasi meja dengan detail berikut:`,
    ``,
    `👤 *Nama:* ${customerName || "-"}`,
    `📍 *Cabang:* ${branch.name}`,
    `📅 *Tanggal & Jam:* ${dateLabel}, ${timeSlot} WIB`,
    `👥 *Jumlah Tamu:* ${guests} Orang`,
    seat3D ? `🪑 *Pilihan Area (3D):* ${seat3D.zone} (${seat3D.tableCode})` : null,
    ``,
    `🍽️ *Pre-Order Menu:*`,
    itemLines,
    ``,
    cartItems.length ? `💰 *Estimasi Total:* Rp ${(total / 1000).toFixed(0)}k` : null,
    `Mohon konfirmasi ketersediaan mejanya ya. Terima kasih!`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

/** Normalisasi nomor WhatsApp ke format digit internasional (62...) tanpa '+' atau pemisah. */
export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
}

export function buildTossWhatsAppUrl(params: TossWhatsAppParams): string {
  const message = buildTossWhatsAppMessage(params);
  const phone = normalizeWhatsAppNumber(params.branch.whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
