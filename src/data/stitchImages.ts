/**
 * Peta aset fotografi lokal TOSS Cafe di bawah /public/.
 * Seluruh URL remote Stitch yang kedaluwarsa telah diganti dengan aset lokal
 * (/images/toss-logo.png, /images/samples/, /images/spaces/, /images/sections/, dan /menus/).
 */
export const STITCH_IMAGES = {
  logo: "/images/toss-logo.png",
  heroPlatter:
    "/images/samples/691602467_18581601232065316_4575929660874119517_n.jpg",
  woodenTable: "/images/sections/wooden-table-surface.jpg",
  favPaketKenyang2: "/menus/nasi paket ayam geprek.png",
  favNasiGulaiRendang: "/menus/nasi gulai rendang.png",
  favRotiCanaiRendang: "/menus/nasi lemak rendang.png",
  favKidsChickenBento: "/menus/kids chicken bento.png",
  spaceIndoorWfc:
    "/images/samples/472922401_18475896751065316_700030833162584711_n.jpg",
  spaceFamilyGroup: "/images/spaces/space-family-group.jpg",
  spaceKidsCorner: "/images/spaces/space-kids-corner.jpg",
  drinkBiscoffCoffee: "/menus/biscoff coffee.png",
  drinkSakuraLychee: "/menus/lychee squash.png",
  drinkChocoMacchiato: "/menus/iced mocha.png",
  drinkBiscoffShavedIce: "/menus/shaved ice biscoff.png",
  splitColdCoffeeIce: "/images/sections/dual-craft-cold-coffee-ice.jpg",
  splitHotRobakKitchen: "/images/sections/dual-craft-hot-robak-kitchen.jpg",
} as const;
