import { BottomMarquee } from "@/components/layout/BottomMarquee";
import { HeritageFooter } from "@/components/layout/HeritageFooter";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { StickyNavbar } from "@/components/layout/StickyNavbar";
import { ModalHost } from "@/components/modals/ModalHost";
import { CravingStrip } from "@/components/sections/CravingStrip";
import { DrinkAndIceCarousel } from "@/components/sections/DrinkAndIceCarousel";
import { DualCraftSlider } from "@/components/sections/DualCraftSlider";
import { EditorialMenuBook } from "@/components/sections/EditorialMenuBook";
import { HeroRotatingPlatter } from "@/components/sections/HeroRotatingPlatter";
import { HourlyMoodsStrip } from "@/components/sections/HourlyMoodsStrip";
import { KitchenAndFavorites } from "@/components/sections/KitchenAndFavorites";
import { SpacesAccordion } from "@/components/sections/SpacesAccordion";
import { SpecialRamadhanCard } from "@/components/sections/SpecialRamadhanCard";
import { TableBuilderSection } from "@/components/sections/TableBuilderSection";
import { WhatsAppBookingCard } from "@/components/sections/WhatsAppBookingCard";

export default function Home() {
  return (
    <>
      <IntroCurtain />
      <StickyNavbar />
      <main>
        {/* [01] Hero Rotating Lazy-Susan Platter */}
        <HeroRotatingPlatter />
        {/* [02] Atur Mejamu Sendiri (Meja Kayu Hidup + Struk) */}
        <TableBuilderSection />
        {/* [03] Lagi Pengen… */}
        <CravingStrip />
        {/* [04] Dapur TOSS + 4 Kartu Favorit */}
        <KitchenAndFavorites />
        {/* [05] Suasana di TOSS (Accordion Foto 6-Strip / Vertikal) */}
        <SpacesAccordion />
        {/* [06] Buka Buku Menu (Flip-Book 3D 6 Bab, 91 Item) */}
        <EditorialMenuBook />
        {/* [07] Pesan Meja Sekarang via WhatsApp */}
        <WhatsAppBookingCard />
        {/* [08] Drink & Shaved Ice Bar (01-08) */}
        <DrinkAndIceCarousel />
        {/* [09] Sorotan Special Ramadhan & Eksklusif Cabang */}
        <SpecialRamadhanCard />
        {/* [10] Setiap Jam Punya Cerita */}
        <HourlyMoodsStrip />
        {/* [11] Dua Racikan. Satu Meja. */}
        <DualCraftSlider />
      </main>
      {/* [12] Footer Heritage Ringkas */}
      <div className="bg-surface-light pb-14 md:pb-16">
        <HeritageFooter />
      </div>
      <BottomMarquee />
      <ModalHost />
    </>
  );
}
