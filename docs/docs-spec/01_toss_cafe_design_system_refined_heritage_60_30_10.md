---
doc_id: "01_DESIGN_SYSTEM"
parent_index: "00_PROJECT_INDEX.md"
project: "TOSS Cafe (Est. 2015) — #TOSSupyourday"
theme_name: "Refined Heritage (60-30-10) — Warm Everyday Hangout Edition"
language: "Full Bahasa Indonesia"
---

# Design System Specification: TOSS Cafe (Refined Heritage 60-30-10)

> **Context Anchor:** Dokumen ini mendefinisikan sistem visual tunggal untuk **TOSS Cafe (`Est. 2015`, `#TOSSupyourday`)**. Gunakan file ini langsung sebagai `DESIGN.md` di Google Stitch maupun sumber token CSS/Tailwind pada implementasi Full-Stack.

---

## 1. Visual Theme & Atmosphere

* **Aesthetic Direction:** *Warm Everyday Hangout* yang dibingkai disiplin *Modern Classic / Refined Heritage*. Elegan, tenang, dan tertata, tetapi tetap hangat dan ramah untuk mahasiswa WFC, anak muda nongkrong, maupun keluarga.
* **Visual Mood:** Netral sejuk yang lega (*Nebulous December*) memberi ruang napas, emas hangat (*Inca Gold*) menciptakan ritme yang menggugah selera, dan biru laut dalam (*Poseidon*) menjadi magnet fokus tunggal untuk aksi utama.
* **Density:** Seimbang dan lapang di atas grid ketat `8px`, mengutamakan border `1px` yang bersih dibandingkan efek dekorasi berlebihan.
* **Strategi Warna 60-30-10:**
  * **60% Dominan (`Nebulous December`):** Kanvas utama halaman, latar Hero, dan permukaan kartu baca yang terang.
  * **30% Sekunder (`Inca Gold`):** Pita konten bergantian, banner Dapur TOSS, kartu struk *Mejamu*, sorotan *Special Ramadhan*, marquee, dan angka besar *Drink Bar*.
  * **10% Aksen (`Poseidon`):** KHUSUS titik fokus prioritas tinggi — tombol CTA utama, headline utama di permukaan terang, tab/cabang/jam aktif, handle split-slider, ikon utama, dan kontainer footer ringkas.

---

## 2. Color Palette & Semantic Tokens

### 60% Dominan — Nebulous December (Kanvas & Netral)

| Token | Nama | Hex | Penggunaan |
|---|---|---|---|
| `canvas` | **Nebulous Base** | `#B6B5C0` | Kanvas utama halaman, bingkai luar, latar Hero |
| `surface-light` | **Soft Mist** | `#F4F3F6` | Kartu konten, navbar, modal, teks di atas gelap/emas (pengganti `#FFFFFF`) |
| `surface-subtle` | **Subtle Surface** | `#E2E1E5` | Panel sekunder, latar badge `HABIS`, hover lembut |
| `border-subtle` | **Border Light** | `#CCCBD2` | Garis pemisah, garis titik harga menu, border kartu terang |
| `border-default` | **Border Default** | `#9A99A8` | Border input form, garis bawah navbar, bingkai di atas kanvas |
| `text-muted` | **Muted Text** | `#504F5F` | Keterangan kecil, metadata, link nav non-aktif, teks `HABIS` |

### 30% Sekunder — Inca Gold (Blok Hangat & Sorotan)

| Token | Nama | Hex | Penggunaan |
|---|---|---|---|
| `secondary` | **Inca Gold Base** | `#A56B1C` | Banner Dapur TOSS, kartu *Special Ramadhan*, marquee bawah & Drink Bar, angka `01–08`, eyebrow di latar terang |
| `secondary-hover` | **Inca Hover** | `#875817` | State hover blok/tombol hangat, warna teks pada badge hangat |
| `secondary-soft` | **Inca Soft** | `#F7EDDE` | Kartu struk *Mejamu*, panel preview cabang, halaman kiri Buku Menu, wadah *Setiap Jam Punya Cerita* |
| `border-warm` | **Inca Border** | `#E7BF88` | Border kartu hangat (`#F7EDDE`), eyebrow di atas latar gelap/emas |
| `text-warm-dark` | **Inca Deep Text** | `#2B1C08` | Teks isi berkontras tinggi di dalam wadah `Inca Soft (#F7EDDE)` |

### 10% Aksen — Poseidon (Titik Fokus Utama)

| Token | Nama | Hex | Penggunaan |
|---|---|---|---|
| `accent-primary` | **Poseidon Base** | `#173A5E` | Tombol CTA utama, headline utama di atas terang, tab/cabang/jam aktif, handle 3D/slider, ikon penting |
| `accent-hover` | **Poseidon Hover** | `#1E4A76` | Hover tombol utama & tautan |
| `accent-active` | **Poseidon Active** | `#112B46` | State ditekan tombol utama & kontainer Footer ringkas gelap |
| `focus-ring` | **Poseidon Focus** | `#548FC9` | Ring fokus keyboard aksesibel (`2px` offset) |
| `accent-soft` | **Poseidon Soft** | `#DDE8F3` | Pill kategori aktif, badge khusus cabang, badge sinkron pre-order |
| `text-primary` | **Deep Ink** | `#0D1F33` | Teks isi utama & paragraf (pengganti `#000000`) |

### Aturan Kontras & Pasangan Warna Ketat

* **Pasangan Disetujui (WCAG AA+):**
  * `Poseidon (#173A5E)` di atas `Nebulous Base (#B6B5C0)` atau `Soft Mist (#F4F3F6)`.
  * `Soft Mist (#F4F3F6)` teks/ikon di atas `Poseidon (#173A5E)`, `Poseidon Active (#112B46)`, atau `Inca Gold (#A56B1C)` (headline/banner besar).
  * `Deep Ink (#0D1F33)` di atas `Soft Mist (#F4F3F6)` atau `Nebulous Base (#B6B5C0)`.
  * `Inca Deep Text (#2B1C08)` di atas `Inca Soft (#F7EDDE)`.
* **Pasangan DILARANG:**
  * **JANGAN PERNAH** menaruh teks kecil `Poseidon (#173A5E)` langsung di atas `Inca Gold (#A56B1C)` (kontras hanya 2.6:1). Jika ada tombol CTA di dalam seksi `#A56B1C`, pakai tombol isi `Soft Mist (#F4F3F6)` dengan teks `#173A5E`, ATAU beri bingkai `1.5px solid #F4F3F6` pada tombol `#173A5E`.
  * **JANGAN PERNAH** memakai `#FFFFFF` atau `#000000`.

---

## 3. Tipografi & Hierarki (Vibe 1B: Warm Everyday Hangout)

| Peran | Font Family | Bobot & Ukuran | Tracking / Line-Height | Warna |
|---|---|---|---|---|
| **Display / Headline Utama** | `Plus Jakarta Sans` | Bold–ExtraBold (`700–800`), Desktop `40–64px`, Mobile `30–40px` | `-0.02em` / `1.08` | `#173A5E` (latar terang), `#F4F3F6` (latar gelap/emas) |
| **Section / Card Title** | `Plus Jakarta Sans` | SemiBold–Bold (`600–700`), `18–28px` | `-0.015em` / `1.2` | `#173A5E` atau `#0D1F33` |
| **Body & UI Copy** | `Inter` / `Plus Jakarta Sans` | Regular–Medium (`400–500`), `14–16px` | `0em` / `1.55` | `#0D1F33` (terang), `#2B1C08` (`#F7EDDE`), `#F4F3F6` (gelap) |
| **Eyebrow & Label** | `Plus Jakarta Sans` | SemiBold (`600`), Uppercase `11–12px` | `+0.08em` / `1.3` | `#A56B1C` (terang), `#E7BF88` (gelap/emas) |

---

## 4. Spesifikasi Komponen UI

### Tombol (Buttons) — Wajib Radius `8px` (`rounded-lg`)
* **Primary Button (10% Fokus):** Fill `#173A5E`, Teks `#F4F3F6`, Hover `#1E4A76`, Active `#112B46`, Padding `12px 24px`, Medium/SemiBold.
* **Secondary Button (Di Kanvas Terang):** Fill transparan, Border `1.5px solid #173A5E`, Teks `#173A5E`, Hover fill `#DDE8F3`.
* **Secondary Button (Di Latar Inca Gold `#A56B1C`):** Fill `#F4F3F6`, Teks `#173A5E`, Hover fill `#DDE8F3`.
* **Warm Highlight Button (Jarang dipakai):** Fill `#A56B1C`, Teks `#F4F3F6`, Hover `#875817`.

### Kartu & Wadah (Cards & Containers) — Radius `12px–16px`
* **Standard Card:** Fill `#F4F3F6` di atas kanvas `#B6B5C0`, Border `1px solid #CCCBD2`, Shadow `0 8px 24px rgba(13, 31, 51, 0.08)`.
* **Warm Highlight Card (30% Role):** Fill `#F7EDDE`, Border `1px solid #E7BF88`, Teks `#2B1C08` / `#0D1F33`.
* **Featured Band (30% Role):** Fill `#A56B1C`, Teks `#F4F3F6`, Eyebrow `#E7BF88`.
* **Modal & Drawer Shadow:** `0 16px 40px rgba(13, 31, 51, 0.14)` (selalu bernuansa Poseidon, jangan hitam murni).

### Form Inputs & Navigation
* **Navbar:** Background `#F4F3F6` (atau translusen `#B6B5C0`), Border bawah `1px solid #9A99A8`. Link non-aktif `#504F5F`, aktif `#173A5E`.
* **Input Form:** Fill `#F4F3F6`, Border `1px solid #9A99A8`, Radius `8px`, Teks `#0D1F33`, Placeholder `#504F5F`, Focus `1.5px solid #173A5E` + ring `#548FC9`.

### Semantik Badge & Tag Khusus TOSS (Pill `9999px`)

| Status / Tag | Background | Border | Warna Teks | Contoh Penggunaan |
|---|---|---|---|---|
| **HABIS (SOLD OUT)** | `#E2E1E5` | `1px solid #CCCBD2` | `#504F5F` | *Nasi Gulai Ayam, Roti Canai Ayam, Bakmie Siram, Mangga Shaved Ice, Nasi Mangkok Blackpepper* |
| **Khusus Cabang** | `#DDE8F3` | `1px solid #9A99A8` | `#173A5E` | *Mie Pedas Lava (Tanray & Siantan)*, *Nasi Mangkok KuNyah (4 cabang)* |
| **Special Ramadhan / Bonus** | `#F7EDDE` | `1px solid #E7BF88` | `#875817` | *Special Ramadhan*, *Gratis Mainan (Kids Bento)*, *Pilihan Rasa BBQ / Rumput Laut* |
| **Status Netral** | `#E2E1E5` | none | `#0D1F33` | Info kategori, label kapasitas |

---

## 5. Layout, Spacing & Guardrail Ringkas

* **Skala Spasi Ketat (`8px`):** `8px, 16px, 24px, 32px, 48px, 64px, 96px`.
* **Desktop Max Width:** `1360px` (`padding: 96px 48px`).
* **Mobile Padding:** `48px 20px` (target viewport `390px`).
* **Guardrail Wajib:**
  * Pertahankan proporsi visual **60% Nebulous / 30% Inca Gold / 10% Poseidon**.
  * Jangan menumpuk beberapa blok besar berwarna `#173A5E` secara berurutan.
  * Selalu pakai `#F4F3F6` dan `#0D1F33` untuk menjaga harmoni tonal.