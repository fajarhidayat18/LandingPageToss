import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TOSS Cafe — #TOSSupyourday | Est. 2015",
  description:
    "TOSS Cafe sejak 2015: roti bakar, nasi goreng, kopi, dan es serut di Tanray, Siantan, Pinyuh, Ketapang. Reservasi meja & pre-order menu langsung lewat WhatsApp. #TOSSupyourday",
  keywords: [
    "TOSS Cafe",
    "TOSSupyourday",
    "kafe",
    "reservasi meja",
    "roti bakar",
    "WFC",
    "Tanray",
    "Siantan",
    "Pinyuh",
    "Ketapang",
  ],
  openGraph: {
    title: "TOSS Cafe — #TOSSupyourday",
    description:
      "Tempat nongkrong hangat sejak 2015. Reservasi meja & pre-order lewat WhatsApp.",
    locale: "id_ID",
    type: "website",
    siteName: "TOSS Cafe",
  },
};

export const viewport: Viewport = {
  themeColor: "#B6B5C0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
