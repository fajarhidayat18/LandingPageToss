import type { MenuBadge, MenuCategory, MenuItem } from "@/types/toss";

export const BADGE_LABEL: Record<MenuBadge, string> = {
  SPECIAL_RAMADHAN: "Special Ramadhan",
  FAVORIT: "Favorit",
  GRATIS_MAINAN: "Gratis Mainan",
  BRANCH_EXCLUSIVE: "Khusus Cabang",
};

/** Label tampilan Bahasa Indonesia untuk setiap kategori katalog. */
export const CATEGORY_DISPLAY_ID: Record<MenuCategory, string> = {
  "Roti Bakar": "Roti Bakar",
  Snacks: "Camilan (Snacks)",
  "Special Ramadhan": "Special Ramadhan",
  "Nasi Goreng": "Nasi Goreng",
  "Nasi Paket & Nasi Sambal": "Nasi Paket & Sambal",
  "Nasi Lemak": "Nasi Lemak",
  "Nasi Mangkok": "Nasi Mangkok",
  "Varian Ayam Jamur & Bakmie": "Ayam Jamur & Bakmie",
  "TOSS Noodles": "Kreasi Mie TOSS",
  "Kids Menu": "Menu Anak",
  "Mie Pedas Lava": "Mie Pedas Lava",
  "Chocolate Drinks": "Minuman Coklat",
  "Coffee Drinks": "Minuman Kopi",
  "Fresh Up Drinks": "Minuman Segar",
  "Shaved Ice Dessert": "Es Serut",
};

/** Mengembalikan catatan ketersediaan cabang (jika ada) yang layak tampil ke pelanggan. */
export function publicNote(item: MenuItem): string | undefined {
  return item.branchExclusiveNote;
}
