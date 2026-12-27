import type { Seat3DSelection } from "@/types/toss";

export interface SpaceItem {
  id: string;
  zone: Seat3DSelection["zone"];
  title: string;
  subtitle: string;
  badge?: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  objectPosition?: string;
}

export const TOSS_SPACES: SpaceItem[] = [
  {
    id: "indoor-wfc",
    zone: "Indoor Full AC / WFC",
    title: "Indoor Full AC / Area WFC",
    subtitle:
      "Ruang sejuk bernuansa kayu hangat, Wi-Fi kencang, dan banyak colokan buat fokus kerja atau nugas seharian.",
    badge: "Favorit WFC",
    highlights: ["Full AC", "Wi-Fi Kencang", "Banyak Colokan"],
    imageUrl: "/images/samples/472922401_18475896751065316_700030833162584711_n.jpg",
    imageAlt: "Area duduk indoor TOSS Cafe bernuansa kayu hangat dengan meja luas untuk WFC",
    objectPosition: "object-center",
  },
  {
    id: "keluarga-grup",
    zone: "Meja Keluarga & Grup Besar",
    title: "Meja Keluarga & Grup Besar",
    subtitle:
      "Sofa panjang dan meja lega untuk 6–12 orang — pas buat bukber, arisan, ulang tahun, hingga kumpul kantor.",
    badge: "Bisa Reserved",
    highlights: ["6–12 Orang", "Cocok Bukber & Arisan", "Bisa Reservasi"],
    imageUrl: "/images/spaces/space-family-group.jpg",
    imageAlt: "Area sofa panjang dan meja kayu luas di TOSS Cafe untuk rombongan dan keluarga",
    objectPosition: "object-center",
  },
  {
    id: "kids-corner",
    zone: "Kids Corner",
    title: "Kids Corner Ramah Keluarga",
    subtitle:
      "Sudut bermain aman tepat di dekat meja orang tua, lengkap dengan Kids Chicken Bento gratis mainan.",
    badge: "Ramah Anak",
    highlights: ["Area Aman", "Dekat Meja Orang Tua", "Gratis Mainan Bento"],
    imageUrl: "/images/spaces/space-kids-corner.jpg",
    imageAlt:
      "Sudut bermain anak Kids Corner yang aman dan nyaman di samping meja keluarga TOSS Cafe",
    objectPosition: "object-center",
  },
  {
    id: "outdoor-santai",
    zone: "Meja Keluarga & Grup Besar",
    title: "Teras Outdoor & Lampu Hangat",
    subtitle:
      "Area terbuka berdesain semen ekspos dengan bangku melingkar dan lampu gantung hangat buat nongkrong sore sampai malam.",
    badge: "Sore & Malam",
    highlights: ["Semi-Outdoor", "String Lights", "Spot Foto"],
    imageUrl: "/images/samples/472345860_18475247395065316_2165200405690924371_n.jpg",
    imageAlt:
      "Area outdoor TOSS Cafe dengan bangku semen melingkar, tanaman, dan lampu gantung hangat",
    objectPosition: "object-center",
  },
  {
    id: "counter-martabak",
    zone: "Indoor Full AC / WFC",
    title: "Bar Order & Dapur Martabak",
    subtitle:
      "Fresh martabak dan roti bakar dibuat hangat setiap hari, ditemani racikan kopi dan es serut langsung dari bar.",
    badge: "Fresh Setiap Hari",
    highlights: ["Fresh Martabak", "Bar Kopi & Es Serut", "Pesan Cepat"],
    imageUrl: "/images/samples/449143906_18436721167065316_6952118753592024361_n.jpg",
    imageAlt: "Area counter Order Here TOSS Cafe dengan dinding kayu hangat dan dekorasi lengkung",
    objectPosition: "object-center",
  },
  {
    id: "momen-kuliner",
    zone: "Meja Keluarga & Grup Besar",
    title: "Momen Makan & Gathering",
    subtitle:
      "Dari sepiring nasi goreng hangat, roti bakar, hingga paket prasmanan untuk merayakan momen spesialmu di TOSS.",
    badge: "11 Tahun Konsisten",
    highlights: ["Menu Lengkap", "Paket Gathering", "Est. 2015"],
    imageUrl: "/images/samples/691602467_18581601232065316_4575929660874119517_n.jpg",
    imageAlt:
      "Sajian nasi goreng ayam, nasi rendang, roti bakar, dan minuman dingin di meja TOSS Cafe",
    objectPosition: "object-center",
  },
];
