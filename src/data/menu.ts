import {
  CATALOG_INTEGRITY_SUMMARY,
  TOSS_BOOK_CHAPTERS,
  TOSS_EXTRAS_TOPPINGS,
  TOSS_MENU_ITEMS,
  formatPriceShort,
  formatRupiahFull,
  getDrinkBarLineup,
  getFavoriteCards,
  getHeroBestsellers,
  getMenuByBranch,
  isItemAvailableAtBranch,
  isItemSoldOutAtBranch,
  type ExtraPortionOption,
  type ExtraTopping,
  type MenuCategory,
  type MenuItem,
} from "@/data/toss_cafe_master_menu_data_73_menu_18_extras";

/**
 * Sumber kebenaran tunggal: src/data/toss_cafe_master_menu_data_73_menu_18_extras.ts
 * 73 menu utama (6 bab) + 18 Extras & Toppings = 91 entri katalog autentik TOSS Cafe.
 * Seluruh aset foto menu diarahkan ke /menus/*.png (public/menus/).
 */

export {
  CATALOG_INTEGRITY_SUMMARY,
  TOSS_BOOK_CHAPTERS,
  TOSS_EXTRAS_TOPPINGS,
  TOSS_MENU_ITEMS,
  formatPriceShort,
  formatRupiahFull,
  getDrinkBarLineup,
  getFavoriteCards,
  getHeroBestsellers,
  getMenuByBranch,
  isItemAvailableAtBranch,
  isItemSoldOutAtBranch,
};

export const MENU_ITEMS: readonly MenuItem[] = TOSS_MENU_ITEMS;
export const EXTRAS: readonly ExtraTopping[] = TOSS_EXTRAS_TOPPINGS;

export const MENU_CATEGORIES: MenuCategory[] = [
  "Roti Bakar",
  "Snacks",
  "Nasi Goreng",
  "Nasi Paket & Nasi Sambal",
  "Nasi Lemak",
  "Nasi Mangkok",
  "Varian Ayam Jamur & Bakmie",
  "TOSS Noodles",
  "Special Ramadhan",
  "Mie Pedas Lava",
  "Kids Menu",
  "Coffee Drinks",
  "Chocolate Drinks",
  "Fresh Up Drinks",
  "Shaved Ice Dessert",
];

/** Nama 6 Bestseller Hero sesuai urutan heroRank di katalog master. */
export const HERO_PLATTER_NAMES: readonly string[] = getHeroBestsellers().map(
  (item) => item.name,
);

export const formatRupiahShort = formatPriceShort;
export const formatRupiah = formatRupiahFull;

/** Item tersedia di cabang (aturan eksklusif cabang). */
export const isAvailableAtBranch = isItemAvailableAtBranch;

/** Status HABIS (SOLD OUT) per cabang dengan fallback defaultSoldOut. */
export const isSoldOutAtBranch = isItemSoldOutAtBranch;

export function getMenuForBranch(branchId: string): MenuItem[] {
  return getMenuByBranch(branchId);
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return TOSS_MENU_ITEMS.find((i) => i.id === id);
}

/** Opsi porsi/harga untuk extra (mengembalikan 1 opsi standar bila tidak bertingkat). */
export function getExtraPortionOptions(
  extra: ExtraTopping,
): ExtraPortionOption[] {
  return extra.portionOptions?.length
    ? extra.portionOptions
    : [{ label: extra.name, price: extra.price }];
}
