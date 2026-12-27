import type { Branch } from "@/types/toss";

/**
 * Daftar cabang resmi TOSS Cafe (>4 cabang) selaras dengan desain Google Stitch
 * dan skema multi-cabang 05_FULLSTACK_HANDOFF.md.
 * Catatan: nomor WhatsApp kasir (62800000000xx) adalah placeholder terstruktur —
 * ganti dengan nomor WhatsApp aktif masing-masing kasir cabang sebelum rilis produksi.
 */
export const BRANCHES: Branch[] = [
  {
    id: "tanray",
    name: "TOSS Tanray",
    address: "Jl. Tanjung Raya II",
    whatsappNumber: "6280000000001",
    hoursWeekday: "10:00 – 23:00 WIB",
    hoursWeekend: "09:00 – 23:30 WIB",
    facilities: [
      "Indoor Full AC / WFC",
      "Meja Keluarga & Grup Besar",
      "Kids Corner",
    ],
    instagramHandle: "tosscafe.id",
  },
  {
    id: "siantan",
    name: "TOSS Siantan",
    address: "Jl. Khatulistiwa, Siantan",
    whatsappNumber: "6280000000002",
    hoursWeekday: "10:00 – 23:00 WIB",
    hoursWeekend: "09:00 – 23:30 WIB",
    facilities: ["Indoor Full AC / WFC", "Meja Keluarga & Grup Besar"],
    instagramHandle: "tosscafe.id",
  },
  {
    id: "pinyuh",
    name: "TOSS Pinyuh",
    address: "Jl. Raya Sungai Pinyuh",
    whatsappNumber: "6280000000003",
    hoursWeekday: "10:00 – 22:30 WIB",
    hoursWeekend: "09:00 – 23:00 WIB",
    facilities: ["Indoor Full AC / WFC", "Meja Keluarga & Grup Besar"],
    instagramHandle: "tosscafe.id",
  },
  {
    id: "ketapang",
    name: "TOSS Ketapang",
    address: "Jl. R. Suprapto, Ketapang",
    whatsappNumber: "6280000000004",
    hoursWeekday: "10:00 – 23:00 WIB",
    hoursWeekend: "09:00 – 23:30 WIB",
    facilities: ["Indoor Full AC / WFC", "Meja Keluarga & Grup Besar"],
    instagramHandle: "tosscafe.id",
  },
  {
    id: "ayani",
    name: "TOSS Ayani",
    address: "Jl. Jend. Ahmad Yani",
    whatsappNumber: "6280000000005",
    hoursWeekday: "10:00 – 23:00 WIB",
    hoursWeekend: "09:00 – 23:30 WIB",
    facilities: ["Indoor Full AC / WFC", "Area Komunitas"],
    instagramHandle: "tosscafe.id",
  },
  {
    id: "kubu-raya",
    name: "TOSS Kubu Raya",
    address: "Jl. Arteri Supadio",
    whatsappNumber: "6280000000006",
    hoursWeekday: "10:00 – 23:00 WIB",
    hoursWeekend: "09:00 – 23:30 WIB",
    facilities: ["Indoor Full AC / WFC", "Meja Keluarga & Grup Besar", "Parkir Luas"],
    instagramHandle: "tosscafe.id",
  },
];

export const DEFAULT_BRANCH_ID = "tanray";

export function getBranchById(id: string): Branch | undefined {
  return BRANCHES.find((b) => b.id === id);
}
