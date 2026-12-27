import {
  Baby,
  Coffee,
  CookingPot,
  CupSoda,
  Flame,
  IceCreamBowl,
  Moon,
  Sandwich,
  Soup,
  UtensilsCrossed,
  Wheat,
  Cookie,
  type LucideIcon,
} from "lucide-react";
import type { MenuCategory } from "@/types/toss";

export const CATEGORY_ICON: Record<MenuCategory, LucideIcon> = {
  "Roti Bakar": Sandwich,
  Snacks: Cookie,
  "Special Ramadhan": Moon,
  "Nasi Goreng": UtensilsCrossed,
  "Nasi Paket & Nasi Sambal": UtensilsCrossed,
  "Nasi Lemak": Wheat,
  "Nasi Mangkok": CookingPot,
  "Varian Ayam Jamur & Bakmie": Soup,
  "TOSS Noodles": Soup,
  "Kids Menu": Baby,
  "Mie Pedas Lava": Flame,
  "Chocolate Drinks": CupSoda,
  "Coffee Drinks": Coffee,
  "Fresh Up Drinks": CupSoda,
  "Shaved Ice Dessert": IceCreamBowl,
};
