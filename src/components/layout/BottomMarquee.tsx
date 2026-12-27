import { MENU_ITEMS, formatRupiahShort } from "@/data/menu";

const price = (name: string) => {
  const item = MENU_ITEMS.find((i) => i.name === name);
  return item ? ` ${formatRupiahShort(item.price).toUpperCase()}` : "";
};

const ANNOUNCEMENTS = [
  "#TOSSUPYOURDAY",
  `ROBAK RENDANG CHEESE${price("Robak Rendang Cheese")}`,
  `SPECIAL RAMADHAN ROTI CANAI RENDANG${price("Roti Canai Rendang")}`,
  `MIE PEDAS LAVA${price("Mie Pedas Lava Gurih")} TANRAY & SIANTAN`,
  `NASI MANGKOK KUNYAH${price("Nasi Mangkok KuNyah (Kulit Renyah)")}`,
  `KIDS CHICKEN BENTO${price("Kids Chicken Bento")} GRATIS MAINAN`,
];

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {ANNOUNCEMENTS.map((item) => (
        <li
          key={item}
          className="whitespace-nowrap px-4 font-headline text-label-lg text-surface-light md:text-title-lg"
        >
          • {item}
        </li>
      ))}
    </ul>
  );
}

export function BottomMarquee() {
  return (
    <div
      role="region"
      aria-label="Pengumuman TOSS Cafe"
      className="toss-marquee fixed inset-x-0 bottom-0 z-40 flex h-10 items-center overflow-x-auto border-t border-border-warm bg-secondary text-surface-light no-scrollbar motion-safe:overflow-hidden md:h-11"
    >
      <div className="toss-marquee-track flex w-max">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
