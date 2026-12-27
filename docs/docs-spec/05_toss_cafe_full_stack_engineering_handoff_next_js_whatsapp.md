---
doc_id: "05_FULLSTACK_HANDOFF"
parent_index: "00_PROJECT_INDEX.md"
dependencies: ["01_DESIGN_SYSTEM.md", "02_WIREFRAME_UX_SPEC.md", "03_MENU_CATALOG.md"]
stack: "Next.js (App Router) + React + TypeScript + Tailwind CSS + Zustand + WhatsApp (wa.me)"
---

# Full-Stack Engineering Handoff — TOSS Cafe

> **Context Anchor:** Blueprint teknis untuk mengimplementasikan desain Google Stitch **TOSS Cafe (`Est. 2015` • `#TOSSupyourday`)** menjadi aplikasi web Full-Stack multi-cabang (`>4 cabang`) dengan filter menu per-cabang, pemilih meja 3D ringan, dan konversi **WhatsApp (`wa.me`)**.

---

## 1. Struktur Folder & Komponen (Next.js App Router)

```text
src/
├── app/
│   ├── layout.tsx                      # Font Plus Jakarta Sans + Inter, Metadata #TOSSupyourday
│   ├── globals.css                     # CSS variables 60-30-10 dari 01_DESIGN_SYSTEM.md
│   └── page.tsx                        # Server Component fetch initial branches & 91 menu items
├── components/
│   ├── layout/
│   │   ├── StickyNavbar.tsx            # Logo TOSS + BranchPill + Jelajah 3D + Pesan Meja
│   │   ├── HeritageFooter.tsx          # Compact #112B46 Footer (Cabang, Jam Buka, Sosmed)
│   │   └── BottomMarquee.tsx           # Fixed #A56B1C ticker (prefers-reduced-motion safe)
│   ├── sections/
│   │   ├── HeroRotatingPlatter.tsx     # 6 Bestseller dishes + counter-rotating CSS plates
│   │   ├── TableBuilderSection.tsx     # Live oak table + category tabs + Extras + Receipt card
│   │   ├── CravingStrip.tsx            # Quick-scroll category icons
│   │   ├── KitchenAndFavorites.tsx     # #A56B1C banner + 4 overlapping favorite cards
│   │   ├── SpacesAccordion.tsx         # Indoor AC/WFC, Meja Keluarga, Kids Corner (+ extensible)
│   │   ├── EditorialMenuBook.tsx       # 6-chapter interactive flip-book (91 items)
│   │   ├── WhatsAppBookingCard.tsx     # Branch/Date/Time/Guest + 3D seat link + wa.me submit
│   │   ├── DrinkAndIceCarousel.tsx     # Tilted 01-08 cards with #A56B1C numerals
│   │   ├── SpecialRamadhanCard.tsx     # Promo slider (Roti Canai Rendang & Mie Pedas Lava)
│   │   ├── HourlyMoodsStrip.tsx        # #F7EDDE lifestyle cards
│   │   └── DualCraftSlider.tsx         # Interactive clip-path Robak & Dapur vs Kopi & Es Serut
│   └── modals/
│       ├── DishDetailModal.tsx         # Variant (BBQ/Rumput Laut) + Extras + Note
│       ├── WhatsAppSummaryDrawer.tsx   # Pre-order review + live WA text preview
│       ├── BranchSelectorModal.tsx     # Multi-branch (>4) switcher + exclusive menu indicator
│       └── SeatPicker3DModal.tsx       # Lean 3D/Isometric zone & table picker (Three.js or SVG)
├── lib/
│   └── whatsapp.ts                     # buildTossWhatsAppUrl() helper
└── store/
    └── useTossStore.ts                 # Zustand: selectedBranch, cart[], bookingDraft, seat3D
```

---

## 2. Skema Data TypeScript (`types/toss.ts`)

```ts
export type MenuBadge =
  | "SPECIAL_RAMADHAN"
  | "FAVORIT"
  | "GRATIS_MAINAN"
  | "BRANCH_EXCLUSIVE";

export interface Branch {
  id: string;                 // e.g., "tanray" | "siantan" | "pinyuh" | "ketapang" | string
  name: string;               // e.g., "TOSS Tanray"
  address: string;            // Alamat resmi cabang
  whatsappNumber: string;     // Format internasional tanpa '+', misal "62812xxxxxxx"
  hoursWeekday: string;       // e.g., "10:00 – 23:00 WIB"
  hoursWeekend: string;       // e.g., "10:00 – 24:00 WIB"
  facilities: string[];       // ["Indoor Full AC / WFC", "Meja Keluarga", "Kids Corner"]
  instagramHandle?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category:
    | "Roti Bakar"
    | "Snacks"
    | "Special Ramadhan"
    | "Nasi Goreng"
    | "Nasi Paket & Nasi Sambal"
    | "Nasi Lemak"
    | "Nasi Mangkok"
    | "Varian Ayam Jamur & Bakmie"
    | "TOSS Noodles"
    | "Kids Menu"
    | "Mie Pedas Lava"
    | "Chocolate Drinks"
    | "Coffee Drinks"
    | "Fresh Up Drinks"
    | "Shaved Ice Dessert";
  price: number;                               // Rupiah penuh, misal 29000 (tampil "29k")
  isSoldOutByBranch?: Record<string, boolean>; // Live stock per cabang
  availableBranches?: string[] | "ALL";        // ["tanray", "siantan"] untuk Mie Pedas Lava
  variants?: string[];                         // ["Barbeque", "Rumput Laut"] untuk Crispy Chicken Fillet
  badges?: MenuBadge[];
  imageUrl: string;
}

export interface ExtraTopping {
  id: string;
  name: string;               // e.g., "Saus Cheese", "Lotus", "Telur"
  price: number;              // e.g., 4000, 5000
}

export interface Seat3DSelection {
  zone: "Indoor Full AC / WFC" | "Meja Keluarga & Grup Besar" | "Kids Corner";
  tableCode: string;          // e.g., "#W4"
  capacityLabel: string;      // e.g., "2–4 Orang"
}
```

---

## 3. Generator Payload WhatsApp (`lib/whatsapp.ts`)

```ts
import type { Branch, Seat3DSelection } from "@/types/toss";

export function buildTossWhatsAppUrl(params: {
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
}): string {
  const { branch, customerName, dateLabel, timeSlot, guests, seat3D, cartItems } = params;

  const total = cartItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const itemLines = cartItems.length
    ? cartItems
        .map((item) => {
          const detail = [
            item.variant ? `Rasa: ${item.variant}` : "",
            item.extras?.length ? `+ ${item.extras.join(", ")}` : "",
            item.note ? `(${item.note})` : "",
          ]
            .filter(Boolean)
            .join(" ");
          return `• ${item.qty}x ${item.name}${detail ? ` [${detail}]` : ""} — Rp ${(
            (item.unitPrice * item.qty) / 1000
          ).toFixed(0)}k`;
        })
        .join("\n")
    : "• (Pesan menu langsung di tempat)";

  const message = [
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
    .filter((line) => line !== null)
    .join("\n");

  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
```

---

## 4. Aturan Sinkronisasi State Antar-Seksi (`useTossStore`)

1. **Perubahan Cabang (`setBranch`):** Otomatis memfilter `MenuItem` berdasarkan `availableBranches`, memperbarui status `HABIS` (`isSoldOutByBranch[branch.id]`), dan memunculkan notifikasi ringan jika ada item di keranjang yang tidak tersedia di cabang baru.
2. **Sinkronisasi Table Builder ↔ Booking Form:** Penambahan menu di seksi `[02] Atur Mejamu Sendiri` atau `[04] Kartu Favorit` langsung memperbarui badge `#DDE8F3` (*Pre-order tersambung*) di seksi `[07] Pesan Meja Sekarang` dan isi `WhatsAppSummaryDrawer`.
3. **Sinkronisasi 3D Picker ↔ Booking Form:** Memilih meja di `SeatPicker3DModal` langsung mengisi `seat3D` pada form reservasi dan preview pesan WhatsApp tanpa reload halaman.