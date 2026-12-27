/**
 * ============================================================================
 * TOSS CAFE (Est. 2015 — #TOSSupyourday)
 * Master Menu Seed & Branch-Aware Query Utilities
 * ============================================================================
 * Source of Truth : docs/toss-spec/03_MENU_CATALOG.md (TOSS TANRAY _compressed.pdf)
 * Total Entries   : 91 (73 Main Menu Items + 18 Extras & Toppings)
 * Language        : 100% Bahasa Indonesia (Warm Everyday Hangout)
 *
 * Self-contained TypeScript module: exports all menu types, catalog constants,
 * 6-chapter Editorial Book metadata, and defensive helper functions ready for
 * Next.js App Router, Zustand stores, and WhatsApp pre-order builders.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. Type Definitions (Compatible with 05_FULLSTACK_HANDOFF.md)
// ----------------------------------------------------------------------------

export type KnownBranchId = "tanray" | "siantan" | "pinyuh" | "ketapang";
export type BranchId = KnownBranchId | (string & {});

export type MenuBadge =
  | "SPECIAL_RAMADHAN"
  | "FAVORIT"
  | "GRATIS_MAINAN"
  | "BRANCH_EXCLUSIVE";

export type MenuCategory =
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

export type TableBuilderTab =
  | "ROTI BAKAR"
  | "NASI"
  | "MIE"
  | "SNACKS"
  | "MINUMAN"
  | "SHAVED ICE";

export type BookChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export interface MenuItem {
  /** Unique URL-safe slug identifier */
  id: string;
  /** Official menu name matching TOSS TANRAY catalog */
  name: string;
  /** Granular menu category */
  category: MenuCategory;
  /** High-level tab grouping for [02] Atur Mejamu Sendiri */
  builderTab: TableBuilderTab;
  /** Editorial Menu Book chapter index (1–6) */
  chapter: BookChapterId;
  /** Full price in IDR (e.g., 29000 renders as "29k") */
  price: number;
  /** Short appetizing Bahasa Indonesia copy for cards & modals */
  description: string;
  /** Optional flavor/temperature variants (e.g., Barbeque / Rumput Laut) */
  variants?: string[];
  /** Visual badges mapped to 01_DESIGN_SYSTEM.md pill semantics */
  badges?: MenuBadge[];
  /** Branch-level availability ("ALL" or restricted branch IDs) */
  availableBranches: BranchId[] | "ALL";
  /** Human-readable restriction label in Bahasa Indonesia */
  branchExclusiveNote?: string;
  /** Per-branch real-time stock status (true = HABIS / SOLD OUT) */
  isSoldOutByBranch?: Record<string, boolean>;
  /** Default global sold-out flag when branch map is not overridden */
  defaultSoldOut?: boolean;
  /** Placement rank (1–6) inside [01] Hero Rotating Platter */
  heroRank?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Appears in [04] 4 Overlapping Favorite Cards */
  isFavoriteCard?: boolean;
  /** Placement rank (1–8) inside [08] Drink & Shaved Ice Bar */
  drinkBarRank?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  /** AI-generated editorial food photography asset path */
  imageUrl: string;
}

export interface ExtraPortionOption {
  label: string;
  price: number;
}

export interface ExtraTopping {
  id: string;
  name: string;
  /** Base price in IDR */
  price: number;
  /** Optional display override (e.g., "2k / 4k" for Pangsit Goreng) */
  priceLabel?: string;
  /** Optional multi-tier portion choices */
  portionOptions?: ExtraPortionOption[];
  /** Suggested pairing categories for smart upsell chips */
  suggestedFor: TableBuilderTab[];
  /** Show inside the quick-add strip under [02] Atur Mejamu Sendiri */
  isQuickAdd?: boolean;
}

export interface BookChapterMeta {
  chapter: BookChapterId;
  title: string;
  shortLabel: string;
  leftPageTitle: string;
  rightPageTitle: string;
  leftCategories: MenuCategory[];
  rightCategories: MenuCategory[];
  includesExtrasOnRight?: boolean;
}

// ----------------------------------------------------------------------------
// 2. Shared Branch Availability & Stock Constants
// ----------------------------------------------------------------------------

const TANRAY_SIANTAN_ONLY: BranchId[] = ["tanray", "siantan"];
const FOUR_MAIN_BRANCHES: BranchId[] = ["pinyuh", "ketapang", "siantan", "tanray"];

/**
 * Default SOLD OUT map applied to the 5 items marked (SOLD OUT) in the PDF.
 * In production, replace or merge with live branch inventory from your API.
 */
const DEFAULT_SOLD_OUT_MAP: Record<string, boolean> = {
  tanray: true,
  siantan: true,
  pinyuh: true,
  ketapang: true,
};

// ----------------------------------------------------------------------------
// 3. Master Main Menu Catalog (73 Authentic Items)
// ----------------------------------------------------------------------------

export const TOSS_MENU_ITEMS: readonly MenuItem[] = [
  // ==========================================================================
  // BAB 1: ROTI BAKAR (11 Menu)
  // ==========================================================================
  {
    id: "robak-keju-buttercream",
    name: "Robak Keju Buttercream",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 20000,
    description: "Roti bakar hangat lembut dengan olesan buttercream manis dan taburan keju parut.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak keju.png",
  },
  {
    id: "robak-coklat",
    name: "Robak Coklat",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 20000,
    description: "Roti bakar klasik renyah di luar, lembut di dalam dengan isian coklat lumer.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak coklat.png",
  },
  {
    id: "robak-coklat-keju",
    name: "Robak Coklat Keju",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 22000,
    description: "Perpaduan favorit sepanjang masa antara coklat manis dan parutan keju gurih.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak coklat keju kacang.png",
  },
  {
    id: "robak-coklat-kacang",
    name: "Robak Coklat Kacang",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 22000,
    description: "Roti bakar coklat lumer dengan taburan kacang sangrai renyah yang wangi.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak coklat keju kacang.png",
  },
  {
    id: "robak-coklat-lotus",
    name: "Robak Coklat Lotus",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 23000,
    description: "Roti bakar coklat kaya rasa dipadu selai dan remahan biskuit Lotus Biscoff karamel.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    imageUrl: "/menus/robak coklat crumble.png",
  },
  {
    id: "robak-coklat-kacang-keju",
    name: "Robak Coklat Kacang Keju",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 24000,
    description: "Kombinasi komplit coklat lumer, kacang renyah, dan keju gurih dalam satu porsi.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak coklat keju kacang.png",
  },
  {
    id: "robak-abon-sapi",
    name: "Robak Abon Sapi",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 26000,
    description: "Roti bakar gurih dengan limpahan abon sapi berbumbu dan saus creamy khas TOSS.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak abon mayo.png",
  },
  {
    id: "robak-crispy-chicken",
    name: "Robak Crispy Chicken",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 26000,
    description: "Roti bakar tebal berisi potongan ayam crispy renyah, selada segar, dan saus spesial.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak ayam teriyaki.png",
  },
  {
    id: "robak-rendang",
    name: "Robak Rendang",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 26000,
    description: "Roti bakar signature berisi suwiran rendang sapi empuk kaya rempah Nusantara.",
    availableBranches: "ALL",
    imageUrl: "/menus/robak smoked beef.png",
  },
  {
    id: "robak-crispy-chicken-cheese",
    name: "Robak Crispy Chicken Cheese",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 29000,
    description: "Ayam crispy gurih berpadu lelehan keju creamy di dalam roti bakar hangat renyah.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    imageUrl: "/menus/robak ayam keju.png",
  },
  {
    id: "robak-rendang-cheese",
    name: "Robak Rendang Cheese",
    category: "Roti Bakar",
    builderTab: "ROTI BAKAR",
    chapter: 1,
    price: 29000,
    description: "Roti bakar tebal renyah dengan isian rendang sapi empuk dan lelehan keju gurih.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    heroRank: 1,
    imageUrl: "/menus/robak smoked beef.png",
  },

  // ==========================================================================
  // BAB 1: SNACKS (5 Menu)
  // ==========================================================================
  {
    id: "toss-cassava",
    name: "TOSS Cassava",
    category: "Snacks",
    builderTab: "SNACKS",
    chapter: 1,
    price: 15000,
    description: "Singkong goreng renyah di luar dan merekah empuk di dalam, camilan wajib saat nongkrong.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    imageUrl: "/menus/singkong goreng.png",
  },
  {
    id: "cheesy-french-fries",
    name: "Cheesy French Fries",
    category: "Snacks",
    builderTab: "SNACKS",
    chapter: 1,
    price: 16000,
    description: "Kentang goreng renyah disajikan hangat dengan siraman saus keju gurih.",
    availableBranches: "ALL",
    imageUrl: "/menus/french fries cheese.png",
  },
  {
    id: "potato-wedges-original",
    name: "Potato Wedges Original",
    category: "Snacks",
    builderTab: "SNACKS",
    chapter: 1,
    price: 19000,
    description: "Potongan kentang wedges berbumbu gurih, digoreng keemasan dan renyah.",
    availableBranches: "ALL",
    imageUrl: "/menus/potato wedges cheese.png",
  },
  {
    id: "crispy-chicken-fillet",
    name: "Crispy Chicken Fillet",
    category: "Snacks",
    builderTab: "SNACKS",
    chapter: 1,
    price: 20000,
    description: "Fillet dada ayam goreng tepung super renyah dengan pilihan bumbu tabur favorit.",
    variants: ["Barbeque", "Rumput Laut"],
    availableBranches: "ALL",
    imageUrl: "/menus/chicken popcorn.png",
  },
  {
    id: "cheesy-potato-wedges",
    name: "Cheesy Potato Wedges",
    category: "Snacks",
    builderTab: "SNACKS",
    chapter: 1,
    price: 21000,
    description: "Potato wedges berbumbu disajikan dengan siraman saus keju melimpah untuk sharing.",
    availableBranches: "ALL",
    imageUrl: "/menus/potato wedges cheese.png",
  },

  // ==========================================================================
  // BAB 2: NASI GORENG (6 Menu)
  // ==========================================================================
  {
    id: "nasi-goreng-telur",
    name: "Nasi Goreng Telur",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 18000,
    description: "Nasi goreng rumahan beraroma gurih hangat dengan telur, acar segar, dan kerupuk.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi goreng kampung.png",
  },
  {
    id: "nasi-goreng-ikan-asin",
    name: "Nasi Goreng Ikan Asin",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 27000,
    description: "Nasi goreng gurih wangi dengan potongan ikan asin renyah dan sentuhan pedas pas.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi goreng kampung.png",
  },
  {
    id: "nasi-goreng-sapi-rendang",
    name: "Nasi Goreng Sapi Rendang",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Nasi goreng rempah berpadu potongan daging sapi rendang empuk kaya bumbu.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi goreng rendang.png",
  },
  {
    id: "nasi-goreng-sapi-asap",
    name: "Nasi Goreng Sapi Asap",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 31000,
    description: "Nasi goreng smoky dengan irisan daging sapi asap lembut dan telur mata sapi.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    imageUrl: "/menus/nasi goreng sapi.png",
  },
  {
    id: "paket-kenyang-2",
    name: "Paket Kenyang 2",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 31000,
    description: "Paket makan lengkap favorit TOSS dengan porsi mantap, pas untuk makan siang atau malam.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    isFavoriteCard: true,
    imageUrl: "/menus/nasi goreng ayam.png",
  },
  {
    id: "nasi-goreng-extra-sapi-asap",
    name: "Nasi Goreng Extra Sapi Asap",
    category: "Nasi Goreng",
    builderTab: "NASI",
    chapter: 2,
    price: 35000,
    description: "Porsi spesial nasi goreng smoky dengan tambahan ekstra daging sapi asap melimpah.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    heroRank: 2,
    imageUrl: "/menus/nasi goreng sapi.png",
  },

  // ==========================================================================
  // BAB 2: NASI PAKET & NASI SAMBAL (4 Menu)
  // ==========================================================================
  {
    id: "nasi-bistik-ayam-original",
    name: "Nasi Bistik Ayam Original",
    category: "Nasi Paket & Nasi Sambal",
    builderTab: "NASI",
    chapter: 2,
    price: 27000,
    description: "Nasi hangat dengan bistik ayam goreng renyah dan saus bistik gurih klasik.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi paket capcay ayam crispy.png",
  },
  {
    id: "nasi-sambal-bawang",
    name: "Nasi Sambal Bawang",
    category: "Nasi Paket & Nasi Sambal",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Nasi pulen hangat dengan lauk ayam goreng renyah dan sambal bawang pedas wangi.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi paket ayam geprek.png",
  },
  {
    id: "nasi-bistik-ayam-saos-blackpepper",
    name: "Nasi Bistik Ayam Saos Blackpepper",
    category: "Nasi Paket & Nasi Sambal",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Bistik ayam renyah disiram saus lada hitam hangat yang gurih dan beraroma.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi paket capcay lada hitam.png",
  },
  {
    id: "nasi-bistik-ayam-saos-mentega",
    name: "Nasi Bistik Ayam Saos Mentega",
    category: "Nasi Paket & Nasi Sambal",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Bistik ayam crispy berbalut saus mentega manis-gurih yang meresap sempurna.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi paket capcay teriyaki.png",
  },

  // ==========================================================================
  // BAB 2: NASI LEMAK (3 Menu)
  // ==========================================================================
  {
    id: "nasi-lemak-ayam-crispy",
    name: "Nasi Lemak Ayam Crispy",
    category: "Nasi Lemak",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Nasi lemak wangi santan dan pandan dengan ayam crispy, sambal khas, kacang, dan teri.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi lemak ayam crispy.png",
  },
  {
    id: "nasi-lemak-rendang",
    name: "Nasi Lemak Rendang",
    category: "Nasi Lemak",
    builderTab: "NASI",
    chapter: 2,
    price: 30000,
    description: "Nasi lemak gurih harum disajikan bersama rendang sapi empuk dan pelengkap klasik.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    heroRank: 3,
    imageUrl: "/menus/nasi lemak rendang.png",
  },
  {
    id: "nasi-lemak-ayam-goreng",
    name: "Nasi Lemak Ayam Goreng",
    category: "Nasi Lemak",
    builderTab: "NASI",
    chapter: 2,
    price: 31000,
    description: "Nasi lemak pulen gurih dengan ayam goreng berbumbu rempah, telur, dan sambal nikmat.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi lemak ayam goreng.png",
  },

  // ==========================================================================
  // BAB 3: NASI MANGKOK (4 Menu)
  // ==========================================================================
  {
    id: "nasi-mangkok-kunyah",
    name: "Nasi Mangkok KuNyah (Kulit Renyah)",
    category: "Nasi Mangkok",
    builderTab: "NASI",
    chapter: 3,
    price: 22000,
    description: "Rice bowl hangat dengan topping kulit ayam goreng super renyah dan bumbu gurih.",
    badges: ["BRANCH_EXCLUSIVE"],
    availableBranches: FOUR_MAIN_BRANCHES,
    branchExclusiveNote: "Hanya cabang Pinyuh, Ketapang, Siantan, Tanray",
    imageUrl: "/menus/nasi mangkok ayam crispy.png",
  },
  {
    id: "nasi-mangkok-ayam-saos-mentega",
    name: "Nasi Mangkok Ayam Saos Mentega",
    category: "Nasi Mangkok",
    builderTab: "NASI",
    chapter: 3,
    price: 26000,
    description: "Nasi mangkok praktis dengan potongan ayam goreng saus mentega gurih manis.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi mangkok ayam teriyaki.png",
  },
  {
    id: "nasi-mangkok-ayam-saos-lemon",
    name: "Nasi Mangkok Ayam Saos Lemon",
    category: "Nasi Mangkok",
    builderTab: "NASI",
    chapter: 3,
    price: 26000,
    description: "Potongan ayam renyah bersiram saus lemon segar asam-manis di atas nasi hangat.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi mangkok ayam lemon.png",
  },
  {
    id: "nasi-mangkok-ayam-saos-blackpepper",
    name: "Nasi Mangkok Ayam Saos Blackpepper",
    category: "Nasi Mangkok",
    builderTab: "NASI",
    chapter: 3,
    price: 26000,
    description: "Rice bowl ayam goreng dengan saus lada hitam hangat yang kaya rasa.",
    availableBranches: "ALL",
    isSoldOutByBranch: { ...DEFAULT_SOLD_OUT_MAP },
    defaultSoldOut: true,
    imageUrl: "/menus/nasi mangkok ayam lada hitam.png",
  },

  // ==========================================================================
  // BAB 3: VARIAN AYAM JAMUR & BAKMIE (4 Menu)
  // ==========================================================================
  {
    id: "bakmie-ayam-jamur",
    name: "Bakmie Ayam Jamur",
    category: "Varian Ayam Jamur & Bakmie",
    builderTab: "MIE",
    chapter: 3,
    price: 22000,
    description: "Bakmie kenyal beraroma minyak bawang dengan topping ayam jamur kecap gurih.",
    availableBranches: "ALL",
    imageUrl: "/menus/mie ayam jamur pangsit.png",
  },
  {
    id: "nasi-ayam-jamur",
    name: "Nasi Ayam Jamur",
    category: "Varian Ayam Jamur & Bakmie",
    builderTab: "NASI",
    chapter: 3,
    price: 24000,
    description: "Nasi putih hangat dengan tumisan ayam jamur manis gurih dan kuah kaldu ringan.",
    availableBranches: "ALL",
    imageUrl: "/menus/nasi tim ayam jamur.png",
  },
  {
    id: "bakmie-ayam-bakso",
    name: "Bakmie Ayam Bakso",
    category: "Varian Ayam Jamur & Bakmie",
    builderTab: "MIE",
    chapter: 3,
    price: 26000,
    description: "Bakmie ayam jamur lengkap dengan bakso sapi kenyal dan kuah kaldu gurih hangat.",
    availableBranches: "ALL",
    imageUrl: "/menus/mie ayam jamur bakso.png",
  },
  {
    id: "bakmie-siram",
    name: "Bakmie Siram",
    category: "Varian Ayam Jamur & Bakmie",
    builderTab: "MIE",
    chapter: 3,
    price: 26000,
    description: "Bakmie lembut disiram kuah kental gurih berisi ayam, jamur, dan sayuran segar.",
    availableBranches: "ALL",
    isSoldOutByBranch: { ...DEFAULT_SOLD_OUT_MAP },
    defaultSoldOut: true,
    imageUrl: "/menus/mie siram ayam jamur.png",
  },

  // ==========================================================================
  // BAB 3: TOSS NOODLES (4 Menu)
  // ==========================================================================
  {
    id: "hot-and-cheesy-noodle",
    name: "Hot & Cheesy Noodle",
    category: "TOSS Noodles",
    builderTab: "MIE",
    chapter: 3,
    price: 20000,
    description: "Mie hangat dengan perpaduan rasa pedas menggugah dan saus keju creamy.",
    availableBranches: "ALL",
    imageUrl: "/menus/mie ayam crispy.png",
  },
  {
    id: "cheesy-noodle",
    name: "Cheesy Noodle",
    category: "TOSS Noodles",
    builderTab: "MIE",
    chapter: 3,
    price: 20000,
    description: "Mie creamy berselimut saus keju lembut gurih, cocok untuk segala usia.",
    availableBranches: "ALL",
    imageUrl: "/menus/mie ayam crispy.png",
  },
  {
    id: "chicken-tomyum-noodle",
    name: "Chicken Tomyum Noodle",
    category: "TOSS Noodles",
    builderTab: "MIE",
    chapter: 3,
    price: 23000,
    description: "Mie kuah tomyum asam-pedas segar beraroma serai dan daun jeruk dengan potongan ayam.",
    availableBranches: "ALL",
    imageUrl: "/menus/mie ramen pedas.png",
  },
  {
    id: "indomie-carbonara",
    name: "Indomie Carbonara",
    category: "TOSS Noodles",
    builderTab: "MIE",
    chapter: 3,
    price: 24000,
    description: "Indomie naik kelas dimasak dengan saus carbonara susu keju creamy dan topping gurih.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    heroRank: 5,
    imageUrl: "/menus/mie carbonara.png",
  },

  // ==========================================================================
  // BAB 4: SPECIAL RAMADHAN / NEW MENU (4 Menu)
  // ==========================================================================
  {
    id: "roti-canai-rendang",
    name: "Roti Canai Rendang",
    category: "Special Ramadhan",
    builderTab: "ROTI BAKAR",
    chapter: 4,
    price: 28000,
    description: "Roti canai berlapis renyah disajikan hangat bersama rendang daging sapi kaya rempah.",
    badges: ["SPECIAL_RAMADHAN", "FAVORIT"],
    availableBranches: "ALL",
    heroRank: 4,
    isFavoriteCard: true,
    imageUrl: "/menus/nasi gulai rendang.png",
  },
  {
    id: "nasi-gulai-rendang",
    name: "Nasi Gulai Rendang",
    category: "Special Ramadhan",
    builderTab: "NASI",
    chapter: 4,
    price: 31000,
    description: "Nasi hangat dengan siraman kuah gulai gurih dan potongan rendang sapi empuk.",
    badges: ["SPECIAL_RAMADHAN", "FAVORIT"],
    availableBranches: "ALL",
    isFavoriteCard: true,
    imageUrl: "/menus/nasi gulai rendang.png",
  },
  {
    id: "nasi-gulai-ayam",
    name: "Nasi Gulai Ayam",
    category: "Special Ramadhan",
    builderTab: "NASI",
    chapter: 4,
    price: 32000,
    description: "Menu Special Ramadhan berupa nasi hangat dengan gulai ayam rempah santan gurih.",
    badges: ["SPECIAL_RAMADHAN"],
    availableBranches: "ALL",
    isSoldOutByBranch: { ...DEFAULT_SOLD_OUT_MAP },
    defaultSoldOut: true,
    imageUrl: "/menus/nasi gulai ayam.png",
  },
  {
    id: "roti-canai-ayam",
    name: "Roti Canai Ayam",
    category: "Special Ramadhan",
    builderTab: "ROTI BAKAR",
    chapter: 4,
    price: 32000,
    description: "Roti canai hangat berlapis disajikan dengan kuah kari/gulai ayam rempah.",
    badges: ["SPECIAL_RAMADHAN"],
    availableBranches: "ALL",
    isSoldOutByBranch: { ...DEFAULT_SOLD_OUT_MAP },
    defaultSoldOut: true,
    imageUrl: "/menus/nasi gulai ayam.png",
  },

  // ==========================================================================
  // BAB 4: MIE PEDAS LAVA (2 Menu — Eksklusif Tanray & Siantan)
  // ==========================================================================
  {
    id: "mie-pedas-lava-gurih",
    name: "Mie Pedas Lava Gurih",
    category: "Mie Pedas Lava",
    builderTab: "MIE",
    chapter: 4,
    price: 14000,
    description: "Mie kenyal pedas nampol bercita rasa asin-gurih dengan taburan renyah khas TOSS.",
    badges: ["BRANCH_EXCLUSIVE"],
    availableBranches: TANRAY_SIANTAN_ONLY,
    branchExclusiveNote: "Hanya cabang Tanray & Siantan",
    imageUrl: "/menus/mie ayam geprek.png",
  },
  {
    id: "mie-pedas-lava-manis",
    name: "Mie Pedas Lava Manis",
    category: "Mie Pedas Lava",
    builderTab: "MIE",
    chapter: 4,
    price: 14000,
    description: "Mie pedas berpadu sentuhan kecap manis gurih yang bikin nagih di setiap suapan.",
    badges: ["BRANCH_EXCLUSIVE"],
    availableBranches: TANRAY_SIANTAN_ONLY,
    branchExclusiveNote: "Hanya cabang Tanray & Siantan",
    imageUrl: "/menus/mie ayam geprek.png",
  },

  // ==========================================================================
  // BAB 4: KIDS MENU (1 Menu)
  // ==========================================================================
  {
    id: "kids-chicken-bento",
    name: "Kids Chicken Bento",
    category: "Kids Menu",
    builderTab: "NASI",
    chapter: 4,
    price: 26000,
    description: "Paket bento ceria ramah anak dengan nasi, ayam crispy lembut, dan GRATIS mainan seru.",
    badges: ["GRATIS_MAINAN", "FAVORIT"],
    availableBranches: "ALL",
    isFavoriteCard: true,
    imageUrl: "/menus/kids chicken bento.png",
  },

  // ==========================================================================
  // BAB 5: COFFEE DRINKS (5 Menu)
  // ==========================================================================
  {
    id: "iced-coffee",
    name: "Iced Coffee",
    category: "Coffee Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 15000,
    description: "Es kopi susu klasik TOSS yang seimbang antara pahit kopi dan lembut manisnya susu.",
    availableBranches: "ALL",
    imageUrl: "/menus/iced coffee latte.png",
  },
  {
    id: "hot-coffee-milk",
    name: "Hot Coffee Milk",
    category: "Coffee Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 15000,
    description: "Kopi susu hangat beraroma lembut, teman terbaik buat kerja WFC di ruang AC.",
    availableBranches: "ALL",
    imageUrl: "/menus/kopi susu aren.png",
  },
  {
    id: "iced-mocca",
    name: "Iced Mocca",
    category: "Coffee Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 16000,
    description: "Paduan dingin kopi pilihan dan coklat lembut yang ringan sekaligus menyegarkan.",
    availableBranches: "ALL",
    imageUrl: "/menus/iced mocha.png",
  },
  {
    id: "iced-biscoff-coffee",
    name: "Iced Biscoff Coffee",
    category: "Coffee Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 20000,
    description: "Es kopi susu creamy dengan sentuhan karamel hangat dan crumble Lotus Biscoff.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    drinkBarRank: 1,
    imageUrl: "/menus/biscoff coffee.png",
  },
  {
    id: "iced-coffee-macchiato",
    name: "Iced Coffee Macchiato",
    category: "Coffee Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 21000,
    description: "Kopi dingin berlapis foam macchiato lembut gurih dengan aftertaste bersih.",
    availableBranches: "ALL",
    imageUrl: "/menus/iced cappuccino.png",
  },

  // ==========================================================================
  // BAB 5: CHOCOLATE DRINKS (6 Menu)
  // ==========================================================================
  {
    id: "iced-milo",
    name: "Iced Milo",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 17000,
    description: "Minuman coklat malt dingin klasik yang kental dan menyegarkan sepanjang hari.",
    availableBranches: "ALL",
    imageUrl: "/menus/milo dinosaur.png",
  },
  {
    id: "iced-choco-mint",
    name: "Iced Choco Mint",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 20000,
    description: "Coklat dingin pekat berpadu sensasi mint sejuk yang ringan di tenggorokan.",
    availableBranches: "ALL",
    imageUrl: "/menus/iced chocolate.png",
  },
  {
    id: "iced-choco-biscoff",
    name: "Iced Choco Biscoff",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 20000,
    description: "Coklat dingin creamy dipadukan manis gurih biskuit karamel Lotus Biscoff.",
    availableBranches: "ALL",
    imageUrl: "/menus/choco crumble.png",
  },
  {
    id: "iced-matcha-latte",
    name: "Iced Matcha Latte",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 21000,
    description: "Green tea matcha autentik dikocok lembut dengan susu segar dingin yang seimbang.",
    availableBranches: "ALL",
    drinkBarRank: 5,
    imageUrl: "/menus/matcha latte.png",
  },
  {
    id: "iced-choco-macchiato",
    name: "Iced Choco Macchiato",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 21000,
    description: "Es coklat kaya rasa dengan lapisan krim macchiato gurih yang lembut di atasnya.",
    availableBranches: "ALL",
    drinkBarRank: 3,
    imageUrl: "/menus/iced chocolate.png",
  },
  {
    id: "iced-milo-macchiato",
    name: "Iced Milo Macchiato",
    category: "Chocolate Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 21000,
    description: "Es Milo favorit ditambah lapisan foam macchiato creamy gurih yang memanjakan.",
    availableBranches: "ALL",
    imageUrl: "/menus/milo dinosaur.png",
  },

  // ==========================================================================
  // BAB 5: FRESH UP DRINKS & OTHER BEVERAGES (9 Menu)
  // ==========================================================================
  {
    id: "tea-hot-iced",
    name: "Tea (Hot/Iced)",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 5000,
    description: "Teh pilihan seduh segar, tersedia dalam pilihan hangat maupun dingin.",
    variants: ["Iced", "Hot"],
    availableBranches: "ALL",
    imageUrl: "/menus/orange squash.png",
  },
  {
    id: "mineral-bottle",
    name: "Mineral Bottle",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 5000,
    description: "Air mineral kemasan dingin atau suhu ruang untuk menemani santapanmu.",
    availableBranches: "ALL",
    imageUrl: "/menus/lychee squash.png",
  },
  {
    id: "lemon-tea",
    name: "Lemon Tea",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 7000,
    description: "Teh segar dengan perasan lemon asam manis yang pas untuk melepas dahaga.",
    availableBranches: "ALL",
    imageUrl: "/menus/orange squash.png",
  },
  {
    id: "authentic-milk-tea",
    name: "Authentic Milk Tea",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 10000,
    description: "Teh susu autentik beraroma pekat dan lembut dengan harga super bersahabat.",
    availableBranches: "ALL",
    imageUrl: "/menus/kopi susu aren.png",
  },
  {
    id: "lemon-squash",
    name: "Lemon Squash",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 15000,
    description: "Minuman bersoda dingin dengan perasan lemon segar yang langsung menyegarkan mood.",
    availableBranches: "ALL",
    imageUrl: "/menus/lychee squash.png",
  },
  {
    id: "orange-juice",
    name: "Orange Juice",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 15000,
    description: "Jus jeruk dingin manis-asam alami, kaya vitamin dan segar diminum siang hari.",
    availableBranches: "ALL",
    imageUrl: "/menus/orange squash.png",
  },
  {
    id: "sakura-lychee",
    name: "Sakura Lychee",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 16000,
    description: "Mocktail segar bernuansa bunga sakura dengan buah leci manis yang ringan.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    drinkBarRank: 2,
    imageUrl: "/menus/lychee squash.png",
  },
  {
    id: "tropical-punch",
    name: "Tropical Punch",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 16000,
    description: "Racikan buah tropis segar dingin yang ceria untuk menemani sore santai di TOSS.",
    availableBranches: "ALL",
    drinkBarRank: 6,
    imageUrl: "/menus/orange squash.png",
  },
  {
    id: "frozen-blue",
    name: "Frozen Blue",
    category: "Fresh Up Drinks",
    builderTab: "MINUMAN",
    chapter: 5,
    price: 16000,
    description: "Minuman biru sejuk bercita rasa citrus menyegarkan, paling pas saat cuaca terik.",
    availableBranches: "ALL",
    drinkBarRank: 4,
    imageUrl: "/menus/blue ocean.png",
  },

  // ==========================================================================
  // BAB 6: SHAVED ICE DESSERT (5 Menu)
  // ==========================================================================
  {
    id: "jajan-doger-shaved-ice",
    name: "Jajan Doger Shaved Ice",
    category: "Shaved Ice Dessert",
    builderTab: "SHAVED ICE",
    chapter: 6,
    price: 17000,
    description: "Es serut lembut terinspirasi es doger klasik dengan rasa manis gurih nostalgia.",
    availableBranches: "ALL",
    drinkBarRank: 8,
    imageUrl: "/menus/shaved ice es campur.png",
  },
  {
    id: "green-tea-shaved-ice",
    name: "Green Tea Shaved Ice",
    category: "Shaved Ice Dessert",
    builderTab: "SHAVED ICE",
    chapter: 6,
    price: 17000,
    description: "Es serut halus rasa green tea matcha wangi dengan siraman manis lembut.",
    availableBranches: "ALL",
    imageUrl: "/menus/shaved ice matcha.png",
  },
  {
    id: "brown-sugar-shaved-ice",
    name: "Brown Sugar Shaved Ice",
    category: "Shaved Ice Dessert",
    builderTab: "SHAVED ICE",
    chapter: 6,
    price: 19000,
    description: "Es serut susu lembut disiram sirup gula aren karamel wangi yang lumer di mulut.",
    availableBranches: "ALL",
    imageUrl: "/menus/shaved ice strawberry.png",
  },
  {
    id: "biscoff-cheese-cake-shaved-ice",
    name: "Biscoff Cheese Cake Shaved Ice",
    category: "Shaved Ice Dessert",
    builderTab: "SHAVED ICE",
    chapter: 6,
    price: 20000,
    description: "Es serut lembut rasa cheesecake creamy dengan taburan remahan Lotus Biscoff renyah.",
    badges: ["FAVORIT"],
    availableBranches: "ALL",
    heroRank: 6,
    drinkBarRank: 7,
    imageUrl: "/menus/shaved ice biscoff.png",
  },
  {
    id: "mangga-shaved-ice",
    name: "Mangga Shaved Ice",
    category: "Shaved Ice Dessert",
    builderTab: "SHAVED ICE",
    chapter: 6,
    price: 22000,
    description: "Es serut halus rasa mangga manis segar dengan topping buah mangga tropis.",
    availableBranches: "ALL",
    isSoldOutByBranch: { ...DEFAULT_SOLD_OUT_MAP },
    defaultSoldOut: true,
    imageUrl: "/menus/shaved ice mango.png",
  },
];

// ----------------------------------------------------------------------------
// 4. Extras & Toppings Catalog (18 Authentic Items)
// ----------------------------------------------------------------------------

export const TOSS_EXTRAS_TOPPINGS: readonly ExtraTopping[] = [
  {
    id: "extra-pangsit-goreng",
    name: "Pangsit Goreng",
    price: 2000,
    priceLabel: "2k / 4k",
    portionOptions: [
      { label: "Porsi Reguler", price: 2000 },
      { label: "Porsi Dobel", price: 4000 },
    ],
    suggestedFor: ["MIE", "NASI"],
  },
  {
    id: "extra-sambal-nasi-lemak",
    name: "Sambal Nasi Lemak",
    price: 3000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-saus-cheese",
    name: "Saus Cheese",
    price: 4000,
    suggestedFor: ["ROTI BAKAR", "SNACKS", "MIE"],
    isQuickAdd: true,
  },
  {
    id: "extra-lotus",
    name: "Lotus",
    price: 4000,
    suggestedFor: ["ROTI BAKAR", "SHAVED ICE", "MINUMAN"],
    isQuickAdd: true,
  },
  {
    id: "extra-cabai-hijau",
    name: "Cabai Hijau",
    price: 4000,
    suggestedFor: ["NASI", "MIE"],
  },
  {
    id: "extra-perkedel",
    name: "Perkedel",
    price: 4000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-sambal-tempe",
    name: "Sambal Tempe",
    price: 4000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-sambal-bawang",
    name: "Sambal Bawang",
    price: 4000,
    suggestedFor: ["NASI", "MIE", "SNACKS"],
    isQuickAdd: true,
  },
  {
    id: "extra-cabe",
    name: "Cabe (Extra)",
    price: 4000,
    suggestedFor: ["MIE", "NASI"],
  },
  {
    id: "extra-nasi-white",
    name: "Nasi White",
    price: 5000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-cheesy-sauce",
    name: "Extra Cheesy Sauce",
    price: 5000,
    suggestedFor: ["ROTI BAKAR", "SNACKS", "MIE"],
  },
  {
    id: "extra-telur",
    name: "Telur",
    price: 5000,
    suggestedFor: ["NASI", "MIE"],
    isQuickAdd: true,
  },
  {
    id: "extra-ice-cream-scoop",
    name: "Ice Cream Scoop",
    price: 5000,
    suggestedFor: ["ROTI BAKAR", "SHAVED ICE", "MINUMAN"],
    isQuickAdd: true,
  },
  {
    id: "extra-sambal-teri",
    name: "Sambal Teri",
    price: 6000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-nasi-lemak",
    name: "Nasi Lemak (Extra)",
    price: 7000,
    suggestedFor: ["NASI"],
  },
  {
    id: "extra-indomie-goreng",
    name: "Indomie Goreng (Extra)",
    price: 7000,
    suggestedFor: ["MIE"],
  },
  {
    id: "extra-potongan-ayam",
    name: "Potongan Ayam",
    price: 20000,
    suggestedFor: ["NASI", "MIE"],
  },
  {
    id: "extra-potongan-ayam-crispy",
    name: "Potongan Ayam Crispy",
    price: 20000,
    suggestedFor: ["NASI", "MIE", "SNACKS"],
  },
];

// ----------------------------------------------------------------------------
// 5. Editorial Menu Book Chapter Configuration (6 Chapters)
// ----------------------------------------------------------------------------

export const TOSS_BOOK_CHAPTERS: readonly BookChapterMeta[] = [
  {
    chapter: 1,
    title: "Roti Bakar & Snacks",
    shortLabel: "Robak & Snacks",
    leftPageTitle: "Roti Bakar (11)",
    rightPageTitle: "Snacks (5)",
    leftCategories: ["Roti Bakar"],
    rightCategories: ["Snacks"],
  },
  {
    chapter: 2,
    title: "Nasi Goreng, Paket & Nasi Lemak",
    shortLabel: "Nasi & Lemak",
    leftPageTitle: "Nasi Goreng (6)",
    rightPageTitle: "Nasi Paket & Nasi Lemak (7)",
    leftCategories: ["Nasi Goreng"],
    rightCategories: ["Nasi Paket & Nasi Sambal", "Nasi Lemak"],
  },
  {
    chapter: 3,
    title: "Nasi Mangkok, Bakmie & TOSS Noodles",
    shortLabel: "Mie & Mangkok",
    leftPageTitle: "Nasi Mangkok & Ayam Jamur (8)",
    rightPageTitle: "TOSS Noodles (4)",
    leftCategories: ["Nasi Mangkok", "Varian Ayam Jamur & Bakmie"],
    rightCategories: ["TOSS Noodles"],
  },
  {
    chapter: 4,
    title: "Special Ramadhan, Mie Lava & Kids",
    shortLabel: "Special Ramadhan",
    leftPageTitle: "Special Ramadhan (4)",
    rightPageTitle: "Mie Pedas Lava & Kids Menu (3)",
    leftCategories: ["Special Ramadhan"],
    rightCategories: ["Mie Pedas Lava", "Kids Menu"],
  },
  {
    chapter: 5,
    title: "Coffee, Chocolate & Fresh Up Drinks",
    shortLabel: "Kopi & Minuman",
    leftPageTitle: "Coffee & Chocolate Drinks (11)",
    rightPageTitle: "Fresh Up Drinks & Lainnya (9)",
    leftCategories: ["Coffee Drinks", "Chocolate Drinks"],
    rightCategories: ["Fresh Up Drinks"],
  },
  {
    chapter: 6,
    title: "Shaved Ice Dessert & Extras",
    shortLabel: "Shaved Ice & Extras",
    leftPageTitle: "Shaved Ice Dessert (5)",
    rightPageTitle: "Extras & Toppings (18)",
    leftCategories: ["Shaved Ice Dessert"],
    rightCategories: [],
    includesExtrasOnRight: true,
  },
];

// ----------------------------------------------------------------------------
// 6. Defensive Helper Functions (Price Formatting & Branch Filtering)
// ----------------------------------------------------------------------------

/**
 * Formats an IDR integer into TOSS Cafe's compact "k" display (e.g., 29000 -> "29k").
 * Safely handles malformed/negative values without throwing.
 */
export function formatPriceShort(price: number): string {
  try {
    if (!Number.isFinite(price) || price < 0) {
      return "0k";
    }
    const inThousands = price / 1000;
    return Number.isInteger(inThousands)
      ? `${inThousands}k`
      : `${inThousands.toFixed(1)}k`;
  } catch {
    return "0k";
  }
}

/**
 * Formats an IDR integer into full Rupiah currency (e.g., 64000 -> "Rp 64.000").
 */
export function formatRupiahFull(price: number): string {
  try {
    const safePrice = Number.isFinite(price) && price > 0 ? Math.round(price) : 0;
    return `Rp ${safePrice.toLocaleString("id-ID")}`;
  } catch {
    return "Rp 0";
  }
}

/**
 * Checks whether a menu item is offered at the selected branch.
 * Example: Mie Pedas Lava returns true ONLY for "tanray" and "siantan".
 */
export function isItemAvailableAtBranch(
  item: MenuItem,
  branchId: BranchId
): boolean {
  if (item.availableBranches === "ALL") {
    return true;
  }
  const normalizedBranch = branchId.trim().toLowerCase();
  return item.availableBranches.some(
    (allowed) => allowed.toLowerCase() === normalizedBranch
  );
}

/**
 * Checks whether a menu item is currently HABIS (SOLD OUT) at the selected branch.
 */
export function isItemSoldOutAtBranch(
  item: MenuItem,
  branchId: BranchId
): boolean {
  const normalizedBranch = branchId.trim().toLowerCase();
  if (
    item.isSoldOutByBranch &&
    Object.prototype.hasOwnProperty.call(item.isSoldOutByBranch, normalizedBranch)
  ) {
    return Boolean(item.isSoldOutByBranch[normalizedBranch]);
  }
  return Boolean(item.defaultSoldOut);
}

/**
 * Returns all menu items offered at a given branch (optionally filtered by TableBuilder tab).
 */
export function getMenuByBranch(
  branchId: BranchId,
  tab?: TableBuilderTab
): MenuItem[] {
  return TOSS_MENU_ITEMS.filter((item) => {
    const branchMatch = isItemAvailableAtBranch(item, branchId);
    const tabMatch = tab ? item.builderTab === tab : true;
    return branchMatch && tabMatch;
  });
}

/**
 * Returns the 6 ordered Bestseller dishes for [01] Hero Rotating Platter.
 */
export function getHeroBestsellers(): MenuItem[] {
  return TOSS_MENU_ITEMS.filter((item) => typeof item.heroRank === "number").sort(
    (a, b) => (a.heroRank ?? 99) - (b.heroRank ?? 99)
  );
}

/**
 * Returns the 4 Favorite cards for [04] Kitchen & Favorites overlapping grid.
 */
export function getFavoriteCards(): MenuItem[] {
  return TOSS_MENU_ITEMS.filter((item) => item.isFavoriteCard === true);
}

/**
 * Returns the 8 ordered drinks & shaved ice items for [08] Drink & Shaved Ice Bar.
 */
export function getDrinkBarLineup(): MenuItem[] {
  return TOSS_MENU_ITEMS.filter(
    (item) => typeof item.drinkBarRank === "number"
  ).sort((a, b) => (a.drinkBarRank ?? 99) - (b.drinkBarRank ?? 99));
}

/**
 * Sanity count export confirming exact catalog integrity (73 + 18 = 91 entries).
 */
export const CATALOG_INTEGRITY_SUMMARY = {
  mainMenuCount: TOSS_MENU_ITEMS.length,
  extrasCount: TOSS_EXTRAS_TOPPINGS.length,
  totalCatalogEntries: TOSS_MENU_ITEMS.length + TOSS_EXTRAS_TOPPINGS.length,
  soldOutDefaultCount: TOSS_MENU_ITEMS.filter((i) => i.defaultSoldOut).length,
} as const;