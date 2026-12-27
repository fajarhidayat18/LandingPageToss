---
doc_id: "00_PROJECT_INDEX"
project: "TOSS Cafe Website & Google Stitch Blueprint"
brand: "TOSS Cafe (Est. 2015) — #TOSSupyourday"
language: "Full Bahasa Indonesia (UI & Copy)"
status: "Production Ready"
---

# TOSS Cafe — Master Project Index (AI Context Router)

> **Instruksi untuk AI / Agent:** Baca file ini terlebih dahulu sebelum memproses file lainnya. File ini adalah *source of truth* yang menghubungkan seluruh spesifikasi proyek agar tidak terjadi kehilangan konteks (*context drift*) saat bekerja per-modul.

## 1. Peta File & Panduan Pembacaan untuk AI

| File | Peran & Isi Utama | Kapan AI Harus Membaca File Ini? |
|---|---|---|
| **`00_PROJECT_INDEX.md`** *(File ini)* | Ringkasan brand, tujuan konversi, guardrail global, & peta file. | **Selalu baca pertama** di awal sesi kerja apa pun. |
| **`01_DESIGN_SYSTEM.md`** | Sistem desain **Refined Heritage (60-30-10)**, token hex, kontras ketat, tipografi, radius, & semantik badge. | Saat membuat UI di Google Stitch, setup Tailwind/CSS, atau melakukan audit visual. |
| **`02_WIREFRAME_UX_SPEC.md`** | Analisis UX, keputusan elemen 3D/WA, ritme 13 seksi, dan wireframe ASCII lengkap Desktop (`1440px`) & Mobile (`390px`). | Saat membangun layout halaman, responsivitas mobile, atau memverifikasi alur interaksi. |
| **`03_MENU_CATALOG.md`** | Katalog lengkap **91 item menu autentik TOSS** (6 bab, harga `k`, status `HABIS`, menu eksklusif cabang, & 18 Extras). | Saat mengisi data menu, membuat seed JSON/database, atau mengisi kartu produk di UI. |
| **`04_STITCH_PROMPTS.md`** | Checklist aset lampiran + **7 prompt siap pakai** untuk Google Stitch (Desktop, Mobile, 4 Modal/Layar, & Audit). | Khusus saat menghasilkan desain layar & modal di **Google Stitch**. |
| **`05_FULLSTACK_HANDOFF.md`** | Arsitektur komponen Next.js/React, state store, skema TypeScript *branch-aware*, & generator URL WhatsApp (`wa.me`). | Saat mengubah desain Stitch menjadi aplikasi Full-Stack React/Next.js + integrasi WhatsApp. |

### Kombinasi Bacaan Cepat Berdasarkan Tugas
* **Generate UI di Google Stitch:** Baca `00_PROJECT_INDEX.md` + `01_DESIGN_SYSTEM.md` + `04_STITCH_PROMPTS.md`.
* **Coding Frontend Layout & Styling:** Baca `01_DESIGN_SYSTEM.md` + `02_WIREFRAME_UX_SPEC.md` + `05_FULLSTACK_HANDOFF.md`.
* **Setup Data Menu & Backend / Seed JSON:** Baca `03_MENU_CATALOG.md` + `05_FULLSTACK_HANDOFF.md`.

---

## 2. Global Context Anchor (Aturan Tidak Boleh Berubah)

| Parameter | Nilai Final yang Wajib Dipertahankan |
|---|---|
| **Nama & Makna Brand** | **TOSS Cafe** (`Est. 2015`) — Terinspirasi dari gestur *high-five* (tos): akrab, hangat, penuh energi kebersamaan. |
| **Tagline Resmi** | `#TOSSupyourday` |
| **Logo** | Menggunakan **Logo Resmi TOSS** (dilampirkan terpisah sebagai aset gambar — jangan membuat logo generik pengganti). |
| **Vibe & Gaya (1B)** | **Warm Everyday Hangout** dibalut palet **Refined Heritage (60-30-10)**. Elegan & tenang secara warna, tetapi hangat, ramah mahasiswa & keluarga secara tipografi (`Plus Jakarta Sans`) dan copy Bahasa Indonesia. |
| **Bahasa UI** | **100% Bahasa Indonesia** untuk seluruh navigasi, headline, tombol, label, status (`HABIS`), dan footer. |
| **Cakupan Cabang** | **Multi-Cabang (>4 cabang)**: *Tanray, Siantan, Pinyuh, Ketapang, + Cabang Lainnya*. Pilihan cabang otomatis memfilter menu eksklusif dan mengarahkan nomor WhatsApp kasir yang sesuai. |
| **Tujuan Konversi Utama** | **Reservasi Meja + Pre-Order Menu → Redirect WhatsApp (`wa.me`)** otomatis (tanpa proses pembayaran/DP rumit). |
| **Fitur 3D View** | Tetap mempertahankan UI/UX **Jelajah 3D / Pilih Meja 3D**, dirampingkan menjadi pemilih zona/meja interaktif yang ikut terkirim ke pesan WhatsApp. |
| **Ruang Nyata TOSS** | 1) **Indoor Full AC / Area WFC**, 2) **Meja Keluarga & Grup Besar**, 3) **Kids Corner / Area Ramah Keluarga** (+ slot fleksibel untuk penambahan ruangan nanti). |
| **Kategori Musiman & Stok** | Pertahankan nama kategori **"Special Ramadhan"** dan tampilkan status **`HABIS`** (`SOLD OUT`) secara eksplisit pada 5 menu terkait. |
| **Arah Fotografi** | Gunakan **foto makanan bergaya AI editorial** (*top-down flat-lay* & pencahayaan hangat) untuk desain, dipadu dengan logo & foto ruangan asli yang dilampirkan. |

---

## 3. Non-Negotiable Visual Guardrails (Ringkasan Cepat)

1. **Aturan 60-30-10 Ketat:** `60%` Nebulous December (`#B6B5C0` & `#F4F3F6`), `30%` Inca Gold (`#A56B1C` & `#F7EDDE`), `10%` Poseidon (`#173A5E` & `#112B46`).
2. **DILARANG** memakai putih murni (`#FFFFFF`) atau hitam murni (`#000000`) — wajib gunakan **Soft Mist (`#F4F3F6`)** dan **Deep Ink (`#0D1F33`)**.
3. **DILARANG** menempatkan teks kecil atau tombol **Poseidon (`#173A5E`)** tanpa bingkai langsung di atas **Inca Gold (`#A56B1C`)** (kontras hanya 2.6:1). Gunakan teks `#F4F3F6` atau tombol `#F4F3F6` berteks `#173A5E`.
4. **DILARANG** mengecat banyak seksi berturut-turut dengan warna `#173A5E` (merusak disiplin aksen 10%).