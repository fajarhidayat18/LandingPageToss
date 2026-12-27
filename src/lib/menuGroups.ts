import type { MenuCategory } from "@/types/toss";

export type MenuGroupId =
  | "roti"
  | "nasi"
  | "mie"
  | "snacks"
  | "minuman"
  | "es"
  | "spesial";

export interface MenuGroup {
  id: MenuGroupId;
  label: string;
  categories: MenuCategory[];
}

/** Tab kategori di "Atur Mejamu Sendiri" (mengelompokkan 15 kategori katalog). */
export const MENU_GROUPS: MenuGroup[] = [
  { id: "roti", label: "Roti Bakar", categories: ["Roti Bakar"] },
  {
    id: "nasi",
    label: "Nasi",
    categories: [
      "Nasi Goreng",
      "Nasi Paket & Nasi Sambal",
      "Nasi Lemak",
      "Nasi Mangkok",
    ],
  },
  {
    id: "mie",
    label: "Mie",
    categories: [
      "TOSS Noodles",
      "Varian Ayam Jamur & Bakmie",
      "Mie Pedas Lava",
    ],
  },
  { id: "snacks", label: "Camilan", categories: ["Snacks"] },
  {
    id: "minuman",
    label: "Minuman",
    categories: ["Coffee Drinks", "Chocolate Drinks", "Fresh Up Drinks"],
  },
  { id: "es", label: "Es Serut", categories: ["Shaved Ice Dessert"] },
  {
    id: "spesial",
    label: "Spesial & Anak",
    categories: ["Special Ramadhan", "Kids Menu"],
  },
];
