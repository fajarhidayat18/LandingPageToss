---
doc_id: "PRD"
project: "TOSS Cafe Web Platform & Multi-Branch Pre-Order Experience"
brand: "TOSS Cafe (Est. 2015) — #TOSSupyourday"
version: "1.0.0"
status: "Approved Baseline"
related_specs:
  - "docs/toss-spec/00_PROJECT_INDEX.md"
  - "docs/toss-spec/01_DESIGN_SYSTEM.md"
  - "docs/toss-spec/02_WIREFRAME_UX_SPEC.md"
  - "docs/toss-spec/03_MENU_CATALOG.md"
  - "docs/toss-spec/05_FULLSTACK_HANDOFF.md"
---

# Product Requirements Document (PRD) — TOSS Cafe

## 1. Executive Summary & Product Vision

**TOSS Cafe (`Est. 2015`)** adalah jaringan kafe multi-cabang (`>4 cabang`) yang terinspirasi dari gestur *high-five* (tos) dengan semangat **`#TOSSupyourday`**. Produk web ini menggantikan pengalaman PDF menu statis menjadi **landing page interaktif multi-cabang** dalam **100% Bahasa Indonesia** yang memadukan estetika **Refined Heritage (60-30-10)** dengan nuansa akrab **Warm Everyday Hangout**.

### Tujuan Bisnis Utama
1. **Konversi Tanpa Friksi ke WhatsApp (`wa.me`):** Mengubah pengunjung menjadi pemesan meja & pre-order menu terstruktur yang langsung masuk ke WhatsApp kasir cabang terpilih (tanpa gesekan pembayaran/DP online di tahap awal).
2. **Peningkatan Rata-Rata Nilai Pesanan (AOV):** Melalui fitur interaktif **"Atur Mejamu Sendiri"** yang mendorong pemilihan menu utama, minuman, serta *Extras & Toppings* (`2k–20k`).
3. **Diferensiasi Pengalaman Multi-Cabang:** Menyajikan **Jelajah 3D / Pilih Meja 3D (Versi Lean)** dan *Branch Switcher* pintar yang otomatis menyaring menu eksklusif cabang dan status stok `HABIS`.

---

## 2. Target Pengguna (User Personas)

| Persona | Kebutuhan Utama | Fitur Kunci di Web TOSS |
|---|---|---|
| **Mahasiswa & Pekerja WFC** | Tempat nyaman *Indoor Full AC*, Wi-Fi kencang, colokan listrik, menu terjangkau (*Mie Pedas Lava 14k*, *Iced Biscoff Coffee 20k*, *Robak*). | *Suasana di TOSS* (WFC), *Pilih Meja 3D* (`Indoor AC / WFC`), *Atur Mejamu Sendiri*. |
| **Keluarga & Orang Tua** | Meja luas untuk rombongan, *Kids Corner* aman, menu ramah anak (*Kids Chicken Bento 26k — Gratis Mainan*), kepastian 100% Halal. | *Meja Keluarga & Kids Corner*, *Buka Buku Menu*, Reservasi meja + pre-order agar makanan cepat tersaji saat datang. |
| **Grup Nongkrong / Komunitas** | Koordinasi pesanan rame-rame sebelum datang (termasuk *Special Ramadhan* & *Shaved Ice*), berbagi rincian estimasi biaya. | *Atur Mejamu Sendiri* + *Ringkasan WhatsApp* dengan estimasi total Rupiah (`Rp`). |

---

## 3. Ruang Lingkup Produk (Scope)

### Termasuk dalam Rilis v1.0 (In-Scope)
* Landing page responsif penuh (**Desktop `1440px`** & **Mobile `390px`**) terdiri dari **13 seksi utama + 1 marquee bawah tetap**.
* Katalog lengkap **91 item menu autentik** dan **18 Extras & Toppings** dalam 6 bab interaktif.
* Sistem **Multi-Cabang (`>4 cabang`)**: *Tanray, Siantan, Pinyuh, Ketapang*, serta struktur data fleksibel untuk penambahan cabang baru.
* **4 Modal / Drawer Pendukung**: *Detail Menu & Topping*, *Drawer Ringkasan WhatsApp*, *Modal Pilih Cabang*, dan *Modal Pilih Meja 3D (Lean)*.
* Sinkronisasi state real-time antara *Branch Switcher* ↔ *Atur Mejamu Sendiri* ↔ *Form Reservasi* ↔ *3D Seat Picker* ↔ *Payload WhatsApp (`wa.me`)*.

### Di Luar Rilis v1.0 (Out-of-Scope / Fase Berikutnya)
* Payment gateway online / pembayaran DP langsung di website.
* *Live seat locking* berbasis WebSocket/POS (reservasi kursi tetap dikonfirmasi manual oleh kasir cabang via WhatsApp).
* Sistem akun login / poin loyalti member.

---

## 4. Kebutuhan Fungsional (Functional Requirements)

| ID | Fitur | Deskripsi & Aturan Bisnis | Kriteria Penerimaan (Acceptance Criteria) |
|---|---|---|---|
| **FR-01** | **Multi-Branch Switcher (`>4 Cabang`)** | Pengguna dapat memilih cabang aktif dari Navbar, *Atur Mejamu Sendiri*, Form Reservasi, atau *Modal Pilih Cabang*. | • Mengganti cabang otomatis memperbarui label cabang aktif, daftar menu eksklusif, status `HABIS`, dan nomor WhatsApp tujuan.<br>• `Mie Pedas Lava` (`14k`) hanya dapat dipesan di **Tanray & Siantan**.<br>• `Nasi Mangkok KuNyah` (`22k`) hanya dapat dipesan di **Pinyuh, Ketapang, Siantan, Tanray**.<br>• Jika item di keranjang tidak tersedia di cabang baru, tampilkan notifikasi jelas dalam Bahasa Indonesia. |
| **FR-02** | **Hero Rotating Platter** | Nampan kayu putar menampilkan 6 Bestseller (*Robak Rendang Cheese*, *Nasi Goreng Extra Sapi Asap*, *Nasi Lemak Rendang*, *Roti Canai Rendang*, *Indomie Carbonara*, *Biscoff Cheese Cake Shaved Ice*). | • Klik panah/indikator memutar piring dengan efek *counter-rotation* sehingga foto makanan tetap tegak.<br>• Tombol **LIHAT DETAIL MENU** membuka *Modal Detail Menu* untuk item yang sedang aktif.<br>• Tetap mulus di `390px` (format setengah lingkaran bawah) dan menghormati `prefers-reduced-motion`. |
| **FR-03** | **Atur Mejamu Sendiri (Table Builder)** | Pengguna merakit pesanan lintas kategori (*Roti Bakar, Nasi, Mie, Snacks, Minuman, Shaved Ice*) + *Quick-Add Extras*. | • Menambah item langsung memunculkan visual piring di atas meja kayu dan memperbarui kartu struk **"MEJAMU"** (`#F7EDDE`).<br>• Estimasi total Rupiah (`Rp`) terhitung akurat termasuk harga varian & topping.<br>• Item berstatus `HABIS` menampilkan badge `#E2E1E5` tanpa tombol `+` (tidak bisa dimasukkan ke keranjang). |
| **FR-04** | **Modal Detail Menu & Topping** | Menampilkan foto close-up, deskripsi, varian rasa (jika ada, mis. *Crispy Chicken Fillet*: `Barbeque` / `Rumput Laut`), checklist 18 Extras, catatan, dan stepper kuantitas. | • Item dengan varian wajib memvalidasi pilihan rasa sebelum ditambahkan.<br>• Harga tombol CTA **"Tambah ke Meja • Rp XXk"** berubah real-time saat topping/kuantitas diubah. |
| **FR-05** | **Buka Buku Menu (6 Bab, 91 Item)** | Katalog digital 2 halaman interaktif menggantikan PDF statis. | • Seluruh **91 menu + 18 Extras** dari `03_MENU_CATALOG.md` tampil dengan nama & harga identik.<br>• Seluruh 5 item `HABIS` dan kategori **Special Ramadhan** beserta badge **Gratis Mainan** (*Kids Chicken Bento*) tampil akurat. |
| **FR-06** | **Suasana di TOSS (Galeri Ruang)** | Akordeon horizontal (Desktop) / kartu bertumpuk (Mobile) menampilkan area nyata TOSS. | • Menampilkan **Indoor Full AC / Area WFC**, **Meja Keluarga & Grup Besar**, dan **Kids Corner / Area Ramah Keluarga**.<br>• Arsitektur data mendukung penambahan area baru tanpa ubah kode layout. |
| **FR-07** | **Jelajah 3D & Pilih Meja (Lean)** | Denah isometrik/3D ringan yang dapat diakses dari Navbar (`JELAJAH 3D`) dan Form Reservasi (`PILIH MEJA DI 3D VIEW →`). | • Pengguna dapat memfilter 3 zona utama, memilih titik meja (mis. `Meja #W4`), melihat kapasitas & fasilitas, lalu klik **"Pilih Area Ini & Lanjut Pesan"**.<br>• Pilihan otomatis tersimpan ke `seat3D` pada store dan muncul di Form Reservasi serta pesan WhatsApp. |
| **FR-08** | **Form Reservasi & Drawer WhatsApp** | Menghimpun cabang, tanggal, jam, jumlah tamu, nama, pilihan meja 3D, dan daftar pre-order. | • Tombol **"KIRIM PESANAN VIA WHATSAPP"** membuka *Drawer Ringkasan* atau langsung mengarahkan ke URL `https://wa.me/{branchWhatsapp}?text={encoded}` yang valid.<br>• Teks WhatsApp rapi, berformat Markdown WhatsApp (`*bold*`), berbahasa Indonesia alami, dan memuat `#TOSSupyourday`.<br>• Tetap berfungsi walau keranjang pre-order kosong (`"(Pesan menu langsung di tempat)"`). |
| **FR-09** | **Special Ramadhan, Drink Bar & Split Slider** | Kartu sorotan *Special Ramadhan* (`Roti Canai Rendang 28k` & `Mie Pedas Lava 14k`), *Drink & Shaved Ice Bar* (`01–08`), dan slider geser *Robak & Dapur vs Kopi & Es Serut*. | • Slider *Dua Racikan. Satu Meja* dapat digeser dengan mouse, sentuhan (touch), maupun keyboard.<br>• Kartu sorotan dapat langsung menambah item ke keranjang *Atur Mejamu Sendiri*. |
| **FR-10** | **Footer Heritage Ringkas** | Wadah `#112B46` menampilkan informasi operasional resmi. | • Memuat **Lokasi Cabang**, **Jam Operasional**, **Media Sosial** (Instagram, TikTok, WhatsApp), **Navigasi**, Logo Resmi TOSS, dan copyright `Est. 2015 • 100% Halal`. |

---

## 5. Kebutuhan Non-Fungsional & Guardrail Kualitas

1. **Kepatuhan Sistem Desain 60-30-10 (`01_DESIGN_SYSTEM.md`):**
   * **0 kemunculan** `#FFFFFF` (wajib `#F4F3F6`) dan `#000000` (wajib `#0D1F33`).
   * **0 pelanggaran kontras** `#173A5E` langsung di atas `#A56B1C` tanpa kontainer/border `#F4F3F6`.
   * Radius ketat `8px` untuk tombol & input, `12px–16px` untuk kartu & modal, grid spasi `8px`.
2. **Bahasa & Aksesibilitas (WCAG 2.1 AA):**
   * 100% copy yang terlihat pengguna dalam Bahasa Indonesia.
   * Seluruh elemen interaktif memiliki fokus keyboard (`#548FC9`, `2px` offset), `aria-label` Bahasa Indonesia, dan kontras teks minimal `4.5:1`.
   * Animasi putaran piring & marquee otomatis berhenti jika OS menyalakan `prefers-reduced-motion: reduce`.
3. **Performa & Responsivitas:**
   * Target Lighthouse Mobile & Desktop: **Performance ≥ 90**, **Accessibility ≥ 95**, **Best Practices ≥ 95**, **SEO ≥ 95**.
   * **Zero horizontal overflow** pada viewport `390px` (Mobile) dan `1440px` (Desktop).
   * Sticky bar ringkasan Mobile tidak menutupi tombol CTA utama atau bertabrakan dengan `BottomMarquee`.

---

## 6. Skenario Edge Case yang Wajib Ditangani

* **Ganti Cabang saat Keranjang Terisi Menu Eksklusif:** Jika pengguna memilih *Mie Pedas Lava* di **Tanray**, lalu mengganti cabang ke **Pinyuh**, tampilkan toast/banner peringatan dan beri opsi menghapus item yang tidak tersedia sebelum kirim ke WhatsApp.
* **Booking Tanpa Pre-Order:** Pengguna hanya ingin pesan tempat (0 item di keranjang) → CTA WhatsApp tetap aktif dan mengirim keterangan `"Pesan menu langsung di tempat"`.
* **Nama Kosong / Jam Belum Dipilih:** Berikan validasi inline ramah dalam Bahasa Indonesia dengan border `#A56B1C` / fokus `#548FC9` (jangan gunakan alert browser bawaan).
* **Gambar Gagal Muat:** Fallback kartu menggunakan permukaan `#E2E1E5` dengan watermark halus Logo TOSS agar layout tidak bergeser (CLS = `0`).

---

## 7. Metrik Keberhasilan (Success Metrics / KPIs)

* **Primary Conversion Rate:** Persentase pengunjung unik yang mengklik **"Lanjut Kirim ke WhatsApp →"**.
* **Pre-Order Attachment Rate:** Persentase klik WhatsApp yang menyertakan minimal 1 item dari *Atur Mejamu Sendiri*.
* **Extras Upsell Rate:** Persentase pesanan pre-order yang menyertakan minimal 1 item dari *Extras & Toppings*.
* **3D Seat Picker Engagement:** Persentase pengguna yang membuka *Jelajah 3D* dan memilih nomor meja sebelum klik WhatsApp.

---

## 8. Roadmap & Definition of Done (DoD)

* **Milestone 1 (Design Lock — Google Stitch):** Seluruh 6 layar (Desktop, Mobile, 4 Modal) disetujui, lolos audit 60-30-10 & menggunakan Logo Resmi TOSS.
* **Milestone 2 (Core Engineering — Phase 1–3):** Next.js App Router, token CSS, 91 item menu terketik penuh, seluruh 13 seksi + 4 modal, dan generator `wa.me` lulus `npm run build` tanpa error TypeScript.
* **Milestone 3 (Skill-Assisted Polish & Verification):** Lulus audit `impeccable`, `web-design-guidelines`, dan uji visual Playwright di `1440px` & `390px`.
* **Milestone 4 (Content & Go-Live):** Pengisian alamat cabang final, jam buka aktual, link media sosial, nomor WhatsApp resmi tiap cabang, dan foto ruangan asli TOSS.