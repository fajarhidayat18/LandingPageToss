---
doc_id: "02_WIREFRAME_UX_SPEC"
parent_index: "00_PROJECT_INDEX.md"
dependencies: ["01_DESIGN_SYSTEM.md", "03_MENU_CATALOG.md"]
project: "TOSS Cafe (Est. 2015) — #TOSSupyourday"
language: "Full Bahasa Indonesia"
---

# Analisis UX & Wireframe Struktural — TOSS Cafe

> **Context Anchor:** Dokumen ini memetakan alur konversi, penyesuaian fitur dari video referensi, ritme halaman 60-30-10, serta wireframe lengkap Desktop (`1440px`) dan Mobile (`390px`) dalam **Full Bahasa Indonesia** untuk **TOSS Cafe (`Est. 2015` • `#TOSSupyourday`)**.

---

## 1. Analisis UX & Keputusan Adaptasi Fitur

| Fitur Referensi | Implementasi di TOSS Cafe | Alasan Bisnis & UX |
|---|---|---|
| **Hero Rotating Platter** | **Dipertahankan (6 Menu Bestseller)** | Efek visual kuat dalam 3 detik; langsung memperlihatkan variasi utama TOSS (Robak, Nasi Goreng, Nasi Lemak, Canai, Mie, Shaved Ice). |
| **Set Your Own Table** | **Dipertahankan → *"Atur Mejamu Sendiri"*** | Mendorong pengunjung merakit pesanan (termasuk *Extras & Toppings* `2k–20k`) dengan visualisasi meja kayu langsung dan struk estimasi Rupiah. |
| **Explore / Book in 3D View** | **UI/UX Dipertahankan, Flow Dirampingkan** | Tetap ada tombol *"Jelajah 3D"* & *"Pilih Meja di 3D View"*, namun membuang elemen non-esensial (pembayaran DP online / *live seat locking*). Outputnya adalah pilihan zona + nomor meja (mis. *Indoor AC / WFC • Meja #W4*) yang otomatis masuk ke pesan WhatsApp. |
| **Open the Book Menu** | **Dipertahankan → *"Buka Buku Menu"*** | Mengubah PDF menu statis menjadi katalog interaktif 6 bab (91 menu) yang mendukung filter cabang dan status `HABIS`. |
| **Form Reservasi Backend** | **Diubah → Redirect WhatsApp (`wa.me`)** | Mengisi pesan WhatsApp secara otomatis (cabang, jadwal, tamu, area 3D, daftar pre-order, estimasi total) langsung ke admin cabang terpilih. |
| **Multi-Cabang (>4 Lokasi)** | **Branch Switcher di Navbar, Form & Modal** | Mendukung **Tanray, Siantan, Pinyuh, Ketapang, + cabang lainnya** sambil menampilkan/menyaring menu eksklusif tiap cabang. |
| **Ruang Nyata TOSS** | **3 Area Inti + Slot Ekspansi** | Menampilkan area nyata: **Indoor Full AC / Area WFC**, **Meja Keluarga & Grup Besar**, dan **Kids Corner / Area Ramah Keluarga** dengan slot terbuka untuk penambahan area baru. |

---

## 2. Peta Ritme Halaman (Menjaga Rasio 60-30-10)

```text
[00] PRELOADER SPLASH            [60% #B6B5C0 | Logo TOSS terlampir | #TOSSupyourday • Est. 2015]
[01] NAVBAR + HERO PLATTER       [60% #F4F3F6 & #B6B5C0 | 10% Headline & CTA #173A5E]
[02] ATUR MEJAMU SENDIRI         [60% #B6B5C0 + #F4F3F6 | 30% Struk Meja #F7EDDE]
[03] LAGI PENGEN APA? (STRIP)    [60% #F4F3F6 + Garis #CCCBD2]
[04] DAPUR TOSS + 4 FAVORIT      [30% Banner #A56B1C | 60% 4 Kartu Overlap #F4F3F6]
[05] SUASANA DI TOSS (RUANG)     [60% #B6B5C0 | Akordeon: Indoor AC/WFC, Keluarga, Kids Corner]
[06] BUKA BUKU MENU (6 BAB)      [60% #F4F3F6 | Halaman Kiri #F7EDDE, Kanan #F4F3F6]
[07] PESAN MEJA VIA WHATSAPP     [60% #B6B5C0 | Kiri #F7EDDE + Kanan Form #F4F3F6]
[08] DRINK & SHAVED ICE BAR      [30% Marquee & Angka #A56B1C | 60% Kanvas #B6B5C0]
[09] SOROTAN SPECIAL RAMADHAN    [30% Kartu Sorotan #A56B1C di atas #B6B5C0]
[10] SETIAP JAM PUNYA CERITA     [30% Wadah Hangat #F7EDDE + Border #E7BF88]
[11] DUA RACIKAN. SATU MEJA.     [60% Split Slider Robak & Dapur vs Kopi & Es | 10% Handle #173A5E]
[12] FOOTER HERITAGE RINGKAS     [10% Wadah Gelap #112B46: Lokasi Cabang, Jam Buka, Sosmed]
[FIXED] MARQUEE PENGUMUMAN BAWAH [30% Strip Tipis #A56B1C | Teks #F4F3F6]
```

---

## 3. Wireframe Desktop (`1440px`)

```text
+==========================================================================================+
| [01] STICKY NAV (BG: #F4F3F6, Border-Bottom: #9A99A8)                                    |
| [LOGO TOSS] [Cabang: Tanray ▾]   BERANDA  ATUR MEJA  MENU  CABANG   [JELAJAH 3D] [PESAN] |
+------------------------------------------------------------------------------------------+
| HERO SECTION (BG: Nebulous Base #B6B5C0 — 60% Dominan)                                   |
|                                                  .----------------------------------.    |
|  #TOSSUPYOURDAY • EST. 2015 (#A56B1C)          .'        (nasi)      (robak)         '.  |
|                                               /      .------------------------.        \ |
|  Robak Rendang                               |      /  TOSS CAFE • EST. 2015   \ (bowl) ||
|  Cheese                                      |  (( [   ROBAK RENDANG CHEESE     ] ))    ||
|  (#173A5E Plus Jakarta Sans ExtraBold)       |      \  #TOSSUPYOURDAY • HALAL   / (ice)  ||
|                                               \      '------------------------'        / |
|  Roti bakar tebal renyah dengan isian          '.         (canai)     (biscoff)      .'  |
|  rendang sapi empuk dan keju lumer gurih.        '----------------------------------'    |
|  (#0D1F33 Deep Ink)                                (Nampan Kayu Putar — 6 Bestseller)    |
|  [ Rp 29k ]  [ LIHAT DETAIL MENU → (#173A5E, 8px) ]                                      |
|  [ ====------ ] (#173A5E aktif di #9A99A8)    <  >                                       |
+==========================================================================================+
| [02] ATUR MEJAMU SENDIRI (BG: Nebulous Base #B6B5C0)                                     |
|------------------------------------------------------------------------------------------|
|                               Atur Mejamu Sendiri (#173A5E)                              |
|        Cabang Aktif: [Tanray ▾] — Menu otomatis menyesuaikan cabang pilihanmu            |
|   .-------------------------.     [#DDE8F3 ROTI BAKAR][NASI][MIE][SNACKS][MINUMAN][ES]   |
|  /    (biscoff)   (robak)    \    +-----------------------------------+   +------------+ |
| |  (cassava) [MEJA] (nasi)    |   | BG: Soft Mist #F4F3F6 (#CCCBD2)   |   | MEJAMU     | |
| |       KAYU TOSS             |   | Robak Rendang Cheese   29k [-]1[+]|   | BG:#F7EDDE | |
| |   (ice)          (cheese)   |   | --------------------------------- |   | #E7BF88    | |
|  \         (cup)             /    | Robak Coklat Lotus     23k   [ + ]|   | Cab: Tanray| |
|   '-------------------------'     | --------------------------------- |   | • Robak    | |
|   (Menu tampil live di atas       | Nasi Goreng Sapi Asap  31k   [ + ]|   |   Rendang  | |
|    meja saat tombol + diklik)     | --------------------------------- |   | • Cassava  | |
|                                   | TOSS Cassava           15k [-]1[+]|   | • Biscoff  | |
|                                   | --------------------------------- |   |------------| |
|                                   | Iced Biscoff Coffee    20k [-]1[+]|   | ESTIMASI   | |
|                                   | --------------------------------- |   | Rp 64k     | |
|                                   | Nasi Gulai Ayam   32k [HABIS]     |   | [#173A5E   | |
|                                   +-----------------------------------+   | PESAN VIA  | |
|                                   [+ Tambah Topping: Saus Cheese 4k • Lotus 4k • Telur 5k]|
+==========================================================================================+
| [03] LAGI PENGEN APA? (BG: Soft Mist #F4F3F6, Garis #CCCBD2)                             |
|  LAGI PENGEN APA HARI INI? (#A56B1C)                                                     |
|  (o) Roti Bakar  (o) Nasi Goreng  (o) Nasi Lemak  (o) TOSS Noodles  (o) Snacks  (o) Ice  |
+==========================================================================================+
| [04] BANNER DAPUR TOSS (30% Inca Gold #A56B1C) + 4 KARTU FAVORIT OVERLAP (#F4F3F6)       |
| +--------------------------------------------------------------------------------------+ |
| | BG: Inca Gold #A56B1C                                                                | |
| | DAPUR TOSS CAFE — SEJAK 2015 (#E7BF88 Eyebrow)                                       | |
| | Robak Hangat, Bumbu Mantap, Pas Buat Rame-Rame (#F4F3F6 Bold)                        | |
| | Dari tempat WFC yang tenang sampai makan bareng keluarga. [LIHAT SEMUA MENU #F4F3F6] | |
| |                                                                                      | |
| |  +----------------+  +----------------+  +----------------+  +----------------+      | |
| +--| [IMG: Paket 2] |--| [IMG: Gulai]   |--| [IMG: Canai]   |--| [IMG: Bento]   |------+ |
|    | BG: #F4F3F6    |  | BG: #F4F3F6    |  | BG: #F4F3F6    |  | BG: #F4F3F6    |        |
|    | PAKET          |  | NASI GULAI     |  | ROTI CANAI     |  | KIDS CHICKEN   |        |
|    | KENYANG 2      |  | RENDANG        |  | RENDANG        |  | BENTO          |        |
|    | 31k [Favorit]  |  | 31k [Ramadhan] |  | 28k [Ramadhan] |  | 26k [Gratis    |        |
|    | [+ ke Meja]    |  | [+ ke Meja]    |  | [+ ke Meja]    |  |  Mainan]       |        |
|    +----------------+  +----------------+  +----------------+  +----------------+        |
+==========================================================================================+
| [05] SUASANA DI TOSS (BG: Nebulous Base #B6B5C0)                                         |
|                               RUANG & FASILITAS (#A56B1C)                                |
|                                  Suasana di TOSS (#173A5E)                               |
|        Nyaman buat kerja sendiri, seru buat nongkrong, aman buat main bareng anak.       |
|  +---------+ +---------+ +--------------------------------+ +---------+ +-------------+  |
|  |         | |         | |                                | |         | |             |  |
|  | Meja    | | Kids    | |   [KARTU FOTO TERBUKA LEBAR]   | | [+ Slot | | [+ Slot     |  |
|  | Keluarga| | Corner  | |   Indoor Full AC / Area WFC    | |  Area   | |  Area       |  |
|  | & Grup  | | Ramah   | |   Wi-Fi Kencang & Banyak       | |  Baru   | |  Tambahan]  |  |
|  | Besar   | | Keluarga| |   Colokan Listrik              | |  Nanti] | |             |  |
|  +---------+ +---------+ +--------------------------------+ +---------+ +-------------+  |
+==========================================================================================+
| [06] BUKA BUKU MENU (BG: #F4F3F6 dengan watermark lembut Logo TOSS)                      |
|                                  KATALOG LENGKAP (#A56B1C)                               |
|                                  Buka Buku Menu (#173A5E)                                |
|              +---------------------------+---------------------------+                   |
|              | BG: Inca Soft #F7EDDE     | BG: Soft Mist #F4F3F6     |                   |
|              |   ROTI BAKAR (11)         | SNACKS & TOPPINGS         |                   |
|          [<] | • Keju Buttercream    20k | • TOSS Cassava        15k | [>]               |
|              | • Coklat Lotus        23k | • Cheesy Wedges       21k |                   |
|              | • Crispy Chk Cheese   29k | • Crispy Chk Fillet   20k |                   |
|              | • Rendang Cheese      29k | • Cheesy French Fries 16k |                   |
|              +---------------------------+---------------------------+                   |
|    [#DDE8F3 Robak & Snacks] [Nasi & Lemak] [Mie & Mangkok] [Special Ramadhan] [Minum] [Es]
+==========================================================================================+
| [07] PESAN MEJA VIA WHATSAPP (Kanvas: #B6B5C0 | Kartu Split: #F7EDDE + #F4F3F6)          |
| +--------------------------------------------------------------------------------------+ |
| | PANEL KIRI (BG: #F7EDDE, #E7BF88) | PANEL KANAN (BG: Soft Mist #F4F3F6)              | |
| | Pesan Meja Sekarang. (#173A5E)    | CABANG: [*Tanray*] [Siantan] [Pinyuh] [Lainnya ▾]| |
| | Pilih cabang, jam & area duduk.   | TANGGAL: [Hari Ini] [Besok] [Sabtu] [Minggu]     | |
| |                                   | JAM:     [11:00] [14:00] [*19:00* #173A5E]       | |
| | +-------------------------------+ | TAMU:    [ - ]  4 Orang  [ + ]   [ Nama Kamu   ] | |
| | | [Foto Area Terpilih:          | | AREA 3D: [Indoor AC/WFC • Meja #W4 (Ubah di 3D)] | |
| | |  Indoor Full AC / WFC Tanray] | | [#DDE8F3 Pre-order tersambung: Rp 64k • 3 menu]  | |
| | +-------------------------------+ | [   KIRIM PESANAN VIA WHATSAPP (#173A5E, 8px)  ] | |
| |                                   | [   PILIH MEJA DI 3D VIEW → (Outline #173A5E)  ] | |
| +-----------------------------------+--------------------------------------------------+ |
+==========================================================================================+
| [08] DRINK & SHAVED ICE BAR (30% Ticker #A56B1C + 60% Kanvas #B6B5C0)                    |
| [=== BG #A56B1C / TEKS #F4F3F6: ICED BISCOFF COFFEE • SAKURA LYCHEE • FROZEN BLUE =====] |
|                           KOPI, COKLAT, FRESH UP & SHAVED ICE (#A56B1C)                  |
|                                  Segar di Setiap Tegukan. (#173A5E)                      |
|                                                                                          |
|    /------------\ 01   \------------/ 02   /------------\ 03   \------------/ 04         |
|   | [Minuman #1] |     | [Minuman #2] |   | [Minuman #3] |     | [Dessert #4] |          |
|   | ICED BISCOFF |     | SAKURA       |   | CHOCO        |     | BISCOFF      |          |
|   | COFFEE • 20k |     | LYCHEE • 16k |   | MACCHIATO 21k|     | SHAVED ICE   |          |
|    \------------/       /------------\     \------------/       /------------\           |
|                     (Bingkai Kartu: #F4F3F6 | Angka Besar: #A56B1C)                      |
+==========================================================================================+
| [09] SOROTAN SPECIAL RAMADHAN & EKSKLUSIF CABANG (Kartu #A56B1C di atas #B6B5C0)         |
|      +----------------------------------------------------------------------------+      |
|      |  SPECIAL RAMADHAN • TOSS CAFE (#E7BF88)            .--------------.        |      |
|      |  Roti Canai                                       /  (Foto Bulat   \       |      |
|      |  Rendang — 28k (#F4F3F6 Bold)                    |   Roti Canai &   |      |      |
|      |  Canai renyah berlapis berpadu rendang daging.    \ Rendang Sapi)  /       |      |
|      |  [ + TAMBAH KE MEJA (#F4F3F6 fill / #173A5E) ]     '--------------'        |      |
|      +----------------------------------------------------------------------------+      |
|       Slide 1: Roti Canai Rendang (28k) • Slide 2: Mie Pedas Lava (14k • Tanray/Siantan) |
+==========================================================================================+
| [10] SETIAP JAM PUNYA CERITA (Wadah Inca Soft #F7EDDE, Border #E7BF88)                   |
| +--------------------------------------------------------------------------------------+ |
| | DI TOSS CAFE (#A56B1C)                              Setiap Jam Punya Cerita (#173A5E)| |
| | +------------+  +------------+  +------------+  +------------+  +------------+       | |
| | | [Foto]     |  | [Foto]     |  | [Foto]     |  | [Foto]     |  | [Foto]     |       | |
| | | WFC & KOPI |  | MAKAN SIANG|  | SHAVED ICE |  | KUMPUL     |  | NONGKRONG  |       | |
| | | INDOOR AC  |  | PAKET HEMAT|  | SORE SEGAR |  | KELUARGA   |  | MIE LAVA   |       | |
| | +------------+  +------------+  +------------+  +------------+  +------------+       | |
| +--------------------------------------------------------------------------------------+ |
|   # T O S S U P Y O U R D A Y  •  R O B A K  •  B I S C O F F  •  S H A V E D  I C E     |
+==========================================================================================+
| [11] DUA RACIKAN. SATU MEJA. (Split Slider Interaktif: Robak & Dapur vs. Kopi & Es Serut)  |
| +------------------------------------------+-------------------------------------------+ |
| |                  [ Kartu #F4F3F6: DUA RACIKAN. SATU MEJA. ]                          | |
| | [ROBAK & DAPUR]     [  #173A5E: PESAN MEJA VIA WHATSAPP     ]      [KOPI & ES SERUT]   | |
| |                                    (#173A5E <>)                                      | |
| | ROBAK & DAPUR (#F4F3F6)                    |                  KOPI & ES SERUT (#F4F3F6)| |
| +------------------------------------------+-------------------------------------------+ |
|         T O S S  C A F E  •  E S T .  2 0 1 5  •  # T O S S U P Y O U R D A Y            |
+==========================================================================================+
| [12] FOOTER HERITAGE RINGKAS (Wadah Rounded Poseidon Active #112B46)                     |
| +--------------------------------------------------------------------------------------+ |
| | Tos Dulu, Baru Nongkrong! #TOSSupyourday (#F4F3F6 Bold)        [LOGO TOSS TERLAMPIR] | |
| |--------------------------------------------------------------------------------------| |
| | LOKASI CABANG (#E7BF88)     JAM OPERASIONAL      MEDIA SOSIAL          NAVIGASI      | |
| | • Cabang Tanray             Senin–Kamis:         Instagram: @___       Atur Meja     | |
| |   [Alamat lengkap...]       [00:00 – 00:00]      TikTok:    @___       Buku Menu     | |
| | • Cabang Siantan            Jumat–Minggu:        WhatsApp:  08xx-xxxx  Jelajah 3D    | |
| | • Cabang Pinyuh & Ketapang  [00:00 – 00:00]      (+ Link Cabang)       Special       | |
| | • [+ Lihat Semua Cabang →]                                             Ramadhan      | |
| |--------------------------------------------------------------------------------------| |
| | © 2026 TOSS Cafe (Est. 2015). Hak cipta dilindungi.  •  #TOSSupyourday  •  100% Halal| |
| +--------------------------------------------------------------------------------------+ |
+==========================================================================================+
| [FIXED BOTTOM MARQUEE — BG: #A56B1C | TEKS: #F4F3F6]                                     |
| • #TOSSUPYOURDAY • ROBAK RENDANG CHEESE 29K • MIE PEDAS LAVA 14K (TANRAY & SIANTAN) •    |
+==========================================================================================+
```

---

## 4. Wireframe Mobile (`390px`)

```text
+-----------------------------+
| [LOGO TOSS] [Tanray ▾] [=]  |  <-- Sticky #F4F3F6 Header (#9A99A8 border)
|-----------------------------|
| BG: Nebulous Base #B6B5C0   |
| #TOSSUPYOURDAY • EST. 2015  |  <-- #A56B1C Eyebrow
| Robak Rendang               |
| Cheese (#173A5E ExtraBold)  |
| Roti bakar tebal isian      |
| rendang sapi & keju lumer.  |
| [29k] [LIHAT MENU #173A5E]  |
|                             |
|     .-----------------.     |
|   .'    [BESTSELLER]   '.   |  <-- Nampan Kayu Putar Setengah
|  /  (o)    ROBAK    (o)  \  |      Lingkaran di Bawah Hero
| +-------------------------+ |
|                             |
|== [02] ATUR MEJAMU SENDIRI =|
|      .---------------.      |
|     / (o)  MEJA   (o) \     |  <-- Simulasi Meja Kayu Live
|     \ (o)  TOSS   (o) /     |
|      '---------------'      |
| Atur Mejamu Sendiri         |
| [#DDE8F3 ROBAK][NASI][MIE]  |
| +---------+ +---------+ +-- |  <-- Kartu #F4F3F6 Geser Horizontal
| | (foto)  | | (foto)  | |   |
| | Rendang | | Lotus   | |   |
| | 29k  +  | | 23k  +  | |   |
| +---------+ +---------+ +-- |
| [BG #F7EDDE: Rp 64k |       |  <-- Bar Ringkasan Sticky Bawah
|  #173A5E: PESAN WHATSAPP ]  |
|                             |
|== [03] LAGI PENGEN APA? ====|
| (o) Robak (o) Nasi (o) Es   |
|                             |
|== [04] DAPUR TOSS + FAVORIT |
| [BANNER INCA GOLD #A56B1C]  |
| +----------------+ +------+ |  <-- Kartu Favorit #F4F3F6 Geser
| | PAKET KENYANG  | |CANAI | |
| | 31k [+ Meja]   | | 28k  | |
| +----------------+ +------+ |
|                             |
|== [05] SUASANA DI TOSS =====|
| [ Indoor Full AC / WFC    ] |  <-- Kartu Banner Lebar (16px)
| [ Meja Keluarga & Grup    ] |
| [ Kids Corner Ramah Anak  ] |
|                             |
|== [06] BUKA BUKU MENU ======|
| +------------+------------+ |
| |  Halaman L |  Halaman R | |  <-- Buku Menu Ringkas 2 Halaman
| +------------+------------+ |
| [<] (•) (•) (•) (•) (•) [>] |
|                             |
|== [07] PESAN MEJA WHATSAPP =|
| +-------------------------+ |
| | BG: Soft Mist #F4F3F6   | |
| | Pesan Meja Sekarang.    | |
| | CABANG:[*Tanray*][Lain▾]| |
| | TANGGAL:[Hari Ini][Bsk] | |
| | JAM:    [14:00][*19:00*]| |
| | TAMU:   [-] 4 Orang [+] | |
| | AREA:   [Indoor AC #W4] | |
| | [#DDE8F3 Pre-order 64k] | |
| | [ KIRIM VIA WHATSAPP  ] | |  <-- #173A5E (8px radius)
| | [ PILIH MEJA 3D VIEW →] | |  <-- Outline 1.5px #173A5E
| +-------------------------+ |
|                             |
|== [08] DRINK & SHAVED ICE ==|
| Segar di Setiap Tegukan.    |
|  /----------\ 01  \------   |  <-- Kartu Miring #F4F3F6 + Angka #A56B1C
| | BISCOFF    |   | SAKURA | |
| | COFFEE 20k |   | LYCHEE | |
|  \----------/     /------   |
|                             |
|== [09] SPECIAL RAMADHAN ====|
| +-------------------------+ |
| | BG: Inca Gold #A56B1C   | |
| | Roti Canai Rendang 28k  | |
| |       (Foto Piring)     | |
| +-------------------------+ |
|                             |
|== [10] SETIAP JAM CERITA ===|
| +-------------------------+ |
| | BG: Inca Soft #F7EDDE   | |
| | Setiap Jam Punya Cerita | |
| | [WFC] [Keluarga] [Lava] | |
| +-------------------------+ |
|                             |
|== [11] ROBAK vs KOPI =======|
| +------------+------------+ |
| |  ROBAK    (<>)   KOPI   | |  <-- Split Slider 4:5
| | [#F4F3F6 > #173A5E WA]  | |
| +------------+------------+ |
|                             |
|== [12] FOOTER RINGKAS ======|
| +-------------------------+ |
| | BG: Poseidon #112B46    | |
| | [LOGO] #TOSSupyourday   | |
| | LOKASI CABANG           | |
| | JAM BUKA  | SOSMED      | |
| +-------------------------+ |
| [FIXED #A56B1C MARQUEE....] |
+-----------------------------+
```