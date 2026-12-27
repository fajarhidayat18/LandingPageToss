---
doc_id: "04_STITCH_PROMPTS"
parent_index: "00_PROJECT_INDEX.md"
dependencies: ["01_DESIGN_SYSTEM.md", "02_WIREFRAME_UX_SPEC.md", "03_MENU_CATALOG.md"]
target_tool: "Google Stitch"
screens_included: ["Desktop 1440px", "Mobile 390px", "Modal Detail Menu", "Drawer WhatsApp", "Modal Pilih Cabang", "Modal 3D Seat Picker"]
---

# Google Stitch Prompt Pack — TOSS Cafe (`#TOSSupyourday`)

> **Context Anchor:** Setiap prompt di bawah bersifat **self-contained** (sudah membawa token 60-30-10, aturan kontras, bahasa Indonesia, dan menu asli TOSS) agar Google Stitch menghasilkan layar yang konsisten tanpa kehilangan konteks.

## Checklist Persiapan Sebelum Generate di Google Stitch
1. **Lampirkan (Attach) Logo Resmi TOSS** (PNG/SVG transparan) di input prompt Stitch sebelum menjalankan Prompt 1 & 2.
2. **Lampirkan 2–4 foto ruangan asli pilihan** (*Indoor Full AC / WFC* atau *Meja Keluarga*); untuk foto makanan, biarkan Stitch memakai arahan *AI-generated editorial food photography* di dalam prompt.
3. **Urutan Generate:** Prompt 1 (Desktop) → Prompt 2 (Mobile) → Prompt 3–6 (4 Modal/Layar Pendukung) → Prompt 7 (Audit 60-30-10).

---

## Prompt 1: Master Landing Page Desktop (`1440px` — Full Bahasa Indonesia)

```text
Design a warm, inviting, modern-heritage desktop web landing page (1440px wide) entirely in Bahasa Indonesia for "TOSS" Cafe (Est. 2015, tagline "#TOSSupyourday" — inspired by a friendly high-five gesture). Place the attached official TOSS logo accurately in the navbar, editorial menu cover, and footer (do not invent a replacement logo). Use AI-generated editorial food photography (warm appetizing lighting, clean top-down flat-lays for platters/tables) harmonized with any attached venue photos.

Vibe & Aesthetic (Warm Everyday Hangout + Refined Heritage 60-30-10):
- Approachable, lively, student & family-friendly hangout atmosphere wrapped in a disciplined, calm 60-30-10 heritage color palette on a strict 8px spacing scale with crisp 1px borders.
- 60% Dominant (Nebulous December): Primary canvas & hero backdrop in Nebulous Base (#B6B5C0); elevated content cards, navbar, and panels in Soft Mist (#F4F3F6); hairlines in #CCCBD2; input/nav borders in #9A99A8; muted metadata & HABIS text in #504F5F; disabled HABIS pills in #E2E1E5.
- 30% Secondary (Inca Gold): Warm feature sections, Special Ramadhan spotlight, marquee strips, and oversized numerals in Inca Gold (#A56B1C); warm receipt/preview cards and tags in Inca Soft (#F7EDDE) with Inca Border (#E7BF88) and dark warm text (#2B1C08).
- 10% Accent (Poseidon): Strictly reserved ONLY for focal points — primary CTA buttons, major headlines on light surfaces, active branch/category/time pills, split-slider handle, and a compact dark footer (#112B46). Use Deep Ink (#0D1F33) for body copy and #DDE8F3 for active filter pills & branch-exclusive badges.
- Strict Contrast Rules: NEVER use pure white (#FFFFFF) or pure black (#000000). NEVER place unbordered Poseidon (#173A5E) text directly on Inca Gold (#A56B1C); inside Inca Gold blocks use Soft Mist (#F4F3F6) text and Soft Mist (#F4F3F6) buttons with Poseidon (#173A5E) text. All shadows must be subtle Poseidon-tinted (rgba(13, 31, 51, 0.08)).
- Typography: Friendly geometric sans-serif "Plus Jakarta Sans" (Bold/ExtraBold 700-800, tight tracking -0.02em) for display headlines; Inter / Plus Jakarta Sans (400-500) for UI and body; uppercase 11-12px (+0.08em tracking) eyebrows in #A56B1C on light surfaces or #E7BF88 on dark/gold surfaces.
- Shapes: Strict 8px corner radius on all buttons and form inputs; 12px-16px corner radius on cards and containers.

Full Bahasa Indonesia Sections (Top to Bottom):
1. Sticky Top Navigation Bar (Soft Mist #F4F3F6, bottom border #9A99A8): Left displays the attached TOSS logo beside a compact branch selector pill ("Cabang: Tanray ▾" in #DDE8F3/#173A5E); center links ("BERANDA", "ATUR MEJA", "MENU", "CABANG") in #504F5F; right buttons (8px radius): outline secondary "JELAJAH 3D" (1.5px solid #173A5E) and solid primary "PESAN MEJA" (#173A5E fill, #F4F3F6 text).
2. Hero Section (Nebulous Base #B6B5C0): Asymmetric 2-column split. Left column shows Inca Gold (#A56B1C) eyebrow "#TOSSUPYOURDAY • EST. 2015", large Plus Jakarta Sans ExtraBold headline "Robak Rendang Cheese" in Poseidon (#173A5E), warm Deep Ink (#0D1F33) copy ("Roti bakar tebal renyah dengan isian rendang sapi empuk dan lelehan keju gurih."), price "Rp 29k" beside a Poseidon (#173A5E, 8px radius) primary button "LIHAT DETAIL MENU", and slide progress bar. Right column displays an oversized top-down circular wooden turntable platter peeking from the right edge holding 6 AI-generated Indonesian cafe dishes radially (Robak Rendang Cheese, Nasi Goreng Extra Sapi Asap, Nasi Lemak Rendang, Roti Canai Rendang, Indomie Carbonara, Biscoff Cheese Cake Shaved Ice) with engraved rim text "TOSS CAFE • EST. 2015 • #TOSSUPYOURDAY".
3. "Atur Mejamu Sendiri" Section (Nebulous Base #B6B5C0): 3-column interactive table builder. Top sub-bar shows active branch selector ("Cabang Aktif: Tanray ▾"). Left: top-down circular wooden cafe table populated live with Robak, TOSS Cassava, and Iced Biscoff Coffee. Center: Soft Mist (#F4F3F6, border #CCCBD2, 16px radius) menu card with category pills ("ROTI BAKAR" active in #DDE8F3/#173A5E, "NASI", "MIE", "SNACKS", "MINUMAN", "SHAVED ICE"), dotted price lines ("Robak Rendang Cheese 29k", "Robak Coklat Lotus 23k", "Nasi Goreng Sapi Asap 31k", "TOSS Cassava 15k", "Iced Biscoff Coffee 20k", and one disabled row "Nasi Gulai Ayam 32k" with muted #E2E1E5 "HABIS" pill), plus quick-add Extras row ("Saus Cheese +4k", "Lotus +4k", "Telur +5k"). Right: sticky warm Inca Soft (#F7EDDE, border #E7BF88) receipt card titled "MEJAMU" with #2B1C08 itemized list, total "Rp 64k", and Poseidon (#173A5E, 8px radius) CTA "PESAN VIA WHATSAPP".
4. "Lagi Pengen Apa?" Craving Strip (Soft Mist #F4F3F6, #CCCBD2 hairlines): Horizontal row of top-down isolated food icons (Roti Bakar, Nasi Goreng, Nasi Lemak, TOSS Noodles, Snacks, Kopi & Coklat, Shaved Ice).
5. "Dapur TOSS" Banner & 4 Overlapping Favorite Cards: Full-width Inca Gold (#A56B1C) band with #E7BF88 eyebrow "DAPUR TOSS CAFE • SEJAK 2015", Soft Mist (#F4F3F6) bold headline "Robak Hangat, Bumbu Mantap, Pas Buat Rame-Rame", and Soft Mist (#F4F3F6) button with Poseidon (#173A5E) text "LIHAT SEMUA MENU". Overlapping the bottom edge onto #B6B5C0 are 4 Soft Mist (#F4F3F6) cards: "PAKET KENYANG 2 — 31k" (tag Favorit), "NASI GULAI RENDANG — 31k" (tag Special Ramadhan), "ROTI CANAI RENDANG — 28k" (tag Special Ramadhan), and "KIDS CHICKEN BENTO — 26k" (#F7EDDE tag "Gratis Mainan"), each with an outline #173A5E "+ ke Meja" button.
6. "Suasana di TOSS" Gallery (Nebulous Base #B6B5C0): Centered #A56B1C eyebrow "RUANG & FASILITAS", #173A5E headline "Suasana di TOSS", above tall rounded (16px) expanding vertical photo panels showcasing real TOSS spaces: expanded center card "Indoor Full AC / Area WFC" (subtitle "Wi-Fi Kencang & Banyak Colokan"), flanked by "Meja Keluarga & Grup Besar", "Kids Corner Ramah Keluarga", plus two clean expandable placeholder strips for upcoming areas.
7. "Buka Buku Menu" Section (Soft Mist #F4F3F6 with faint TOSS logo watermark): Open 2-page editorial menu spread (left page #F7EDDE showing Roti Bakar 20k-29k, right page #F4F3F6 showing Snacks & Toppings 4k-21k) with 6 chapter pills below ("Robak & Snacks", "Nasi & Lemak", "Mie & Mangkok", "Special Ramadhan", "Kopi & Minuman", "Shaved Ice & Extras").
8. "Pesan Meja Sekarang." WhatsApp Reservation Card (Nebulous Base #B6B5C0 wrapping a 16px 2-column card): Left Inca Soft (#F7EDDE, border #E7BF88) panel showing headline and selected space preview photo ("Indoor Full AC / WFC — Cabang Tanray"). Right Soft Mist (#F4F3F6) panel with Multi-Branch selector pills ("Tanray" active #173A5E, "Siantan", "Pinyuh", "Ketapang", "+ Cabang Lainnya ▾"), Date pills ("Hari Ini", "Besok", "Sabtu", "Minggu"), Time slots ("11:00", "14:00", "19:00" active #173A5E), Guest stepper ("4 Orang"), selected 3D seat pill ("Area: Indoor AC / WFC • Meja #W4"), #DDE8F3 synced pre-order badge ("Pre-order tersambung: Rp 64k • 3 menu"), solid Poseidon (#173A5E) CTA "KIRIM PESANAN VIA WHATSAPP", and outline #173A5E secondary CTA "PILIH MEJA DI 3D VIEW →".
9. Drink & Shaved Ice Bar: Inca Gold (#A56B1C) marquee strip ("ICED BISCOFF COFFEE • SAKURA LYCHEE • FROZEN BLUE • BISCOFF SHAVED ICE") over #B6B5C0 canvas with headline "Segar di Setiap Tegukan." (#173A5E) and 4 alternately tilted (-3deg/+3deg) Soft Mist (#F4F3F6) cards with oversized Inca Gold (#A56B1C) numerals 01-04 ("ICED BISCOFF COFFEE 20k", "SAKURA LYCHEE 16k", "ICED CHOCO MACCHIATO 21k", "BISCOFF CHEESE CAKE SHAVED ICE 20k").
10. "Special Ramadhan" Spotlight Card: Centered 16px rounded Inca Gold (#A56B1C) promo card on #B6B5C0 featuring "Roti Canai Rendang — 28k" (#E7BF88 eyebrow "SPECIAL RAMADHAN • TOSS CAFE", #F4F3F6 bold title, #F4F3F6/#173A5E "+ TAMBAH KE MEJA" button, and circular top-down photo on right) with pagination dot to "Mie Pedas Lava — 14k (Khusus Tanray & Siantan)".
11. "Setiap Jam Punya Cerita." Band: Rounded Inca Soft (#F7EDDE, border #E7BF88) container holding 5 horizontal lifestyle cards ("WFC & KOPI INDOOR AC", "MAKAN SIANG HEMAT", "SHAVED ICE SORE", "KUMPUL KELUARGA", "NONGKRONG MIE LAVA") over faint #9A99A8 outline marquee "#TOSSUPYOURDAY • ROBAK • BISCOFF • SHAVED ICE".
12. "Dua Racikan. Satu Meja." Interactive Split Showcase: Wide 16px rounded comparison card splitting hot toasted Robak & smoky Nasi Goreng ("ROBAK & DAPUR") on the left from cold Iced Biscoff Coffee & Shaved Ice ("KOPI & ES SERUT") on the right, separated by a #F4F3F6 line, circular Poseidon (#173A5E) drag handle, and centered #F4F3F6 floating card containing a #173A5E "PESAN MEJA VIA WHATSAPP" button.
13. Compact Heritage Footer: Rounded Poseidon Active (#112B46) container displaying "Tos Dulu, Baru Nongkrong! #TOSSupyourday" (#F4F3F6) with the attached TOSS logo, 4 clean columns with #E7BF88 headers ("LOKASI CABANG" listing Tanray, Siantan, Pinyuh, Ketapang & Lihat Semua Cabang; "JAM OPERASIONAL"; "MEDIA SOSIAL" for Instagram, TikTok, WhatsApp; and "NAVIGASI"), plus bottom bar "© 2026 TOSS Cafe • Est. 2015 • 100% Halal".
14. Persistent thin bottom marquee in Inca Gold (#A56B1C) with scrolling Soft Mist (#F4F3F6) text ("• #TOSSUPYOURDAY • ROBAK RENDANG CHEESE 29K • SPECIAL RAMADHAN ROTI CANAI RENDANG 28K • MIE PEDAS LAVA 14K TANRAY & SIANTAN •").
```

---

## Prompt 2: Mobile Responsive Landing Page (`390px` — Full Bahasa Indonesia)

```text
Design the mobile web landing page (390px wide) entirely in Bahasa Indonesia for "TOSS" Cafe (Est. 2015, "#TOSSupyourday") using the attached official TOSS logo and the strict Refined Heritage 60-30-10 color system with a Warm Everyday Hangout vibe (Plus Jakarta Sans Bold/ExtraBold headlines, Inter body).
- 60% Dominant: Nebulous Base (#B6B5C0) canvas & Soft Mist (#F4F3F6) cards.
- 30% Secondary: Inca Gold (#A56B1C) feature bands & Inca Soft (#F7EDDE) warm containers.
- 10% Accent: Poseidon (#173A5E) ONLY for primary 8px-radius CTAs, headlines on light, active states, and compact dark footer (#112B46). Deep Ink (#0D1F33) body copy. Zero pure #FFFFFF or #000000; never place unbordered #173A5E text on #A56B1C.

Mobile Vertical Flow:
1. Sticky Top Bar (#F4F3F6, bottom border #9A99A8): Attached TOSS logo left, compact branch pill "Tanray ▾" (#DDE8F3/#173A5E), and clean hamburger icon right (#173A5E).
2. Hero (#B6B5C0): Stacked layout. Top shows #A56B1C eyebrow "#TOSSUPYOURDAY • EST. 2015", #173A5E bold headline "Robak Rendang Cheese", short Indonesian copy, "Rp 29k", and #173A5E 8px-radius "LIHAT MENU" button. Bottom half displays a large semicircular rotating wooden platter anchored to the bottom edge with AI-generated top-down Robak, Nasi Goreng, and Iced Biscoff Coffee.
3. "Atur Mejamu Sendiri" (#B6B5C0): Centered circular wooden table visual at top, category filter tabs ("ROTI BAKAR" active #DDE8F3, "NASI", "MIE", "SNACKS", "MINUMAN", "ES"), horizontal swipeable Soft Mist (#F4F3F6) cards ("Robak Rendang Cheese 29k +", "Robak Coklat Lotus 23k +", "TOSS Cassava 15k +", plus disabled #E2E1E5 "HABIS" card), and a sticky bottom warm Inca Soft (#F7EDDE, border #E7BF88) bar displaying "Estimasi: Rp 64k" beside a Poseidon (#173A5E) "PESAN WHATSAPP" button.
4. Inca Gold (#A56B1C) "Dapur TOSS" banner (#F4F3F6 text) followed by horizontal swipeable #F4F3F6 Favorite cards ("Paket Kenyang 2 — 31k", "Roti Canai Rendang — 28k Special Ramadhan", "Kids Chicken Bento — 26k Gratis Mainan").
5. "Suasana di TOSS" stacked wide rounded (16px) space cards: "Indoor Full AC / Area WFC", "Meja Keluarga & Grup Besar", and "Kids Corner Ramah Keluarga".
6. "Buka Buku Menu" compact 2-page menu spread with 6 chapter indicator dots.
7. "Pesan Meja Sekarang." Soft Mist (#F4F3F6) 16px rounded card on #B6B5C0 with Branch pills ("Tanray" active #173A5E, "Siantan", "Lainnya ▾"), Date pills, 3-column Time grid, Guest stepper ("4 Orang"), 3D area summary chip ("Indoor AC • Meja #W4"), #DDE8F3 pre-order badge ("Pre-order: Rp 64k"), solid #173A5E "KIRIM VIA WHATSAPP" button, and 1.5px #173A5E outline "PILIH MEJA DI 3D VIEW →" button.
8. "Segar di Setiap Tegukan." tilted #F4F3F6 drink cards with #A56B1C numerals ("01 Iced Biscoff Coffee 20k", "02 Sakura Lychee 16k"), Inca Gold (#A56B1C) "Special Ramadhan: Roti Canai Rendang 28k" spotlight card, Inca Soft (#F7EDDE) "Setiap Jam Punya Cerita." horizontal strip, tall 4:5 "ROBAK & DAPUR vs KOPI & ES SERUT" split slider with #173A5E handle, compact 2-column Poseidon Active (#112B46) Footer (Lokasi Cabang, Jam Buka, Sosmed), and fixed bottom Inca Gold (#A56B1C) marquee strip.
```

---

## Prompt 3 (Modal A): Modal Detail Menu & Pilih Topping / Rasa

```text
Design a clean, interactive "Detail Menu & Tambah Topping" modal overlay (for both Desktop 560px centered modal and Mobile 390px bottom sheet) for "TOSS" Cafe in Bahasa Indonesia, strictly following the Refined Heritage 60-30-10 design system (Soft Mist #F4F3F6 surface, Nebulous Base #B6B5C0 dimmed backdrop, Inca Soft #F7EDDE warm accent badges, Poseidon #173A5E primary 8px-radius CTA, Deep Ink #0D1F33 copy, Plus Jakarta Sans Bold titles, zero #FFFFFF or #000000).

Modal Structure:
1. Top Hero Food Image (16px top radius) showing an appetizing AI-generated close-up of "Crispy Chicken Fillet" or "Robak Rendang Cheese" with a top-left warm badge ("Favorit TOSS" in #F7EDDE/#875817) and a top-right Soft Mist (#F4F3F6) circular close button (×).
2. Dish Header: Title "Robak Rendang Cheese" (#173A5E), price "Rp 29k" (#A56B1C Bold), short appetizing Indonesian description (#0D1F33), and a subtle branch availability chip ("Tersedia di Semua Cabang" in #DDE8F3/#173A5E).
3. Optional Variant Selector (shown for items like Crispy Chicken Fillet): Radio pills with #9A99A8 borders and #DDE8F3/#173A5E active state ("Pilihan Rasa: Barbeque / Rumput Laut").
4. Scrollable "Tambah Extras & Toppings" Checklist (1px #CCCBD2 dividers): Checkboxes for real TOSS toppings — "Saus Cheese (+4k)", "Lotus (+4k)", "Extra Cheesy Sauce (+5k)", "Telur (+5k)", "Ice Cream Scoop (+5k)", "Sambal Bawang (+4k)".
5. Special Note Input: Soft Mist (#F4F3F6) input with #9A99A8 border (8px radius), placeholder "Catatan (contoh: keju dipisah, tidak pedas...)".
6. Sticky Footer Bar (Inca Soft #F7EDDE, top border #E7BF88): Left quantity stepper ("[-] 1 [+]"), right solid Poseidon (#173A5E, 8px radius) CTA button reading "Tambah ke Meja • Rp 33k".
```

---

## Prompt 4 (Modal B): Drawer Ringkasan Pre-Order & Kirim WhatsApp

```text
Design a sleek slide-over "Ringkasan Pesanan & Kirim WhatsApp" drawer (440px wide on desktop over a blurred #B6B5C0 backdrop) for "TOSS" Cafe in Bahasa Indonesia using the Refined Heritage 60-30-10 palette (Soft Mist #F4F3F6 main container, Inca Soft #F7EDDE summary blocks with #E7BF88 borders, Poseidon #173A5E focal CTA, Deep Ink #0D1F33 copy, Plus Jakarta Sans typography, 8px button radius, zero #FFFFFF/#000000).

Drawer Content:
1. Header (#F4F3F6, bottom border #CCCBD2): Title "Ringkasan Mejamu" (#173A5E Bold), subtitle "Siap dikirim ke WhatsApp kasir cabang" (#504F5F), close button (×).
2. Booking Details Summary Card (Inca Soft #F7EDDE, border #E7BF88, 12px radius): Compact grid showing "Cabang: TOSS Tanray", "Waktu: Sabtu, 19:00 WIB", "Tamu: 4 Orang", and "Area Pilihan (3D): Indoor Full AC / WFC • Meja #W4" with a small "Ubah" link in #173A5E.
3. Itemized Pre-Order List (#F4F3F6): Clean rows with thumbnail food icons, item name, selected toppings, quantity stepper ([- 1 +]), and price:
   - Robak Rendang Cheese + Saus Cheese (4k) — Rp 33k
   - TOSS Cassava — Rp 15k
   - Iced Biscoff Coffee — Rp 20k
   - Subtle notice banner (#DDE8F3/#173A5E): "Pembayaran dilakukan langsung di kasir saat tiba di TOSS."
4. Live WhatsApp Message Preview Box (#E2E1E5 subtle surface, 12px radius, monospace/clean text): Shows a realistic preview snippet of the auto-generated Indonesian WhatsApp message ("Halo TOSS Tanray! #TOSSupyourday Saya mau pesan meja untuk 4 orang...").
5. Sticky Bottom Action Area (#F4F3F6, top border #CCCBD2): Total Estimate row ("Estimasi Total: Rp 68k" in #173A5E Bold) above a full-width Poseidon (#173A5E, 8px radius) primary button with WhatsApp icon: "Lanjut Kirim ke WhatsApp →" and a subtle secondary outline button "Tambah Menu Lagi".
```

---

## Prompt 5 (Modal C): Modal Pilih Cabang TOSS (`Multi-Cabang >4`)

```text
Design a clean, scannable "Pilih Cabang TOSS Cafe" modal (640px wide desktop / mobile sheet) in Bahasa Indonesia supporting more than 4 branches, styled strictly in the Refined Heritage 60-30-10 system (Soft Mist #F4F3F6 card, Nebulous Base #B6B5C0 backdrop, Inca Soft #F7EDDE badges, Poseidon #173A5E active selection & buttons, Deep Ink #0D1F33 copy, Plus Jakarta Sans typography, 8px inputs/buttons, 16px modal radius, zero #FFFFFF/#000000).

Modal Content:
1. Header: Eyebrow "JARINGAN CABANG TOSS • EST. 2015" (#A56B1C), headline "Pilih Cabang Terdekatmu" (#173A5E Bold), and a search input ("Cari nama cabang atau area..." with #9A99A8 border, 8px radius).
2. Scrollable Branch Card List (2-column grid on desktop, 1-column on mobile):
   - Card 1 (Active/Selected — 1.5px solid #173A5E border, #DDE8F3 subtle header tint): "TOSS Tanray" • Status badge "Buka Sekarang" • Facilities tags ("Indoor AC/WFC", "Meja Keluarga", "Kids Corner") • Exclusive Menu tags (#F7EDDE/#875817): "Ada Mie Pedas Lava & Nasi Mangkok KuNyah".
   - Card 2 (#F4F3F6, border #CCCBD2): "TOSS Siantan" • Facilities tags • Exclusive tag: "Ada Mie Pedas Lava & KuNyah".
   - Card 3: "TOSS Pinyuh" • Exclusive tag: "Ada Nasi Mangkok KuNyah".
   - Card 4: "TOSS Ketapang" • Exclusive tag: "Ada Nasi Mangkok KuNyah".
   - Card 5 & 6: Extensible branch slots ("TOSS Cabang [Nama Cabang 5]", "TOSS Cabang [Nama Cabang 6]") showing address placeholder and opening hours so the multi-branch hub scales cleanly beyond 4 locations.
3. Footer Bar: Short helper note ("Pilihan menu & nomor WhatsApp akan otomatis menyesuaikan cabang terpilih.") + Poseidon (#173A5E, 8px radius) button "Konfirmasi Cabang".
```

---

## Prompt 6 (Modal D): Modal Pilih Meja 3D / Denah Interaktif (Versi Lean)

```text
Design an interactive full-screen "Jelajah 3D & Pilih Area Meja" modal overlay (1280px desktop / 390px mobile) for "TOSS" Cafe in Bahasa Indonesia using the Refined Heritage 60-30-10 design system (Nebulous Base #B6B5C0 frame, Soft Mist #F4F3F6 floating control panels, Inca Gold #A56B1C highlighted zone markers, Poseidon #173A5E selected table & primary 8px-radius CTA, Deep Ink #0D1F33 text, Plus Jakarta Sans typography, zero #FFFFFF/#000000).

Streamlined 3D Seat Picker UI (No complex payment/locking clutter):
1. Top Floating Bar (#F4F3F6, 12px radius, border #CCCBD2): Left shows attached TOSS logo + "Jelajah Ruang 3D — Cabang Tanray" (#173A5E Bold); center has 3 clean zone filter pills ("Indoor Full AC / WFC" active in #173A5E/#F4F3F6, "Meja Keluarga & Grup", "Kids Corner"); right has a close button ("Kembali ke Form ×").
2. Main Interactive Isometric / 3D Cafe Floorplan Viewport (70% width on desktop): A warm, clean architectural 3D isometric cutaway illustration of TOSS Cafe matching the Nebulous/Gold/Navy aesthetic, clearly visualizing:
   - Zone A: "Indoor Full AC / Area WFC" (clean wooden tables with laptop/power outlet icons, one highlighted table "#W4" ringed in Poseidon #173A5E).
   - Zone B: "Meja Keluarga & Grup Besar" (spacious long booths for 6–10 guests).
   - Zone C: "Kids Corner / Ramah Keluarga" (safe family seating near play area).
   - Floating warm Inca Gold (#A56B1C) hotspot pins with Soft Mist (#F4F3F6) icons.
3. Right Floating Info Card (30% width, Soft Mist #F4F3F6 with Inca Soft #F7EDDE top highlight, 16px radius):
   - Selected Area Title: "Meja #W4 — Indoor Full AC / WFC" (#173A5E)
   - Capacity & Perks badges (#F7EDDE/#875817): "Kapasitas 2–4 Orang", "Wi-Fi Kencang", "Dekat Colokan".
   - Small realistic interior preview thumbnail of that zone.
   - Clean note (#504F5F): "Pilihan area ini akan otomatis masuk ke pesan WhatsApp reservasi kamu."
   - Full-width Poseidon (#173A5E, 8px radius) CTA button: "Pilih Area Ini & Lanjut Pesan".
```

---

## Prompt 7: Follow-Up Audit & Polish Prompts

* **Audit 60-30-10 & Kontras:**
  > *"Audit seluruh layar terhadap aturan 60-30-10: pastikan 60% menggunakan Nebulous Base (#B6B5C0) dan Soft Mist (#F4F3F6), 30% menggunakan Inca Gold (#A56B1C) dan Inca Soft (#F7EDDE), dan Poseidon (#173A5E) ketat di ~10% titik fokus saja. Ganti semua #FFFFFF ke #F4F3F6 dan #000000 ke #0D1F33. Pastikan tidak ada teks #173A5E tanpa bingkai langsung di atas #A56B1C."*
* **Audit Bahasa & Status Menu:**
  > *"Pastikan 100% teks tombol, navigasi, dan heading menggunakan Bahasa Indonesia yang hangat (gaya nongkrong sehari-hari). Pastikan menu HABIS (Nasi Gulai Ayam, Roti Canai Ayam, Bakmie Siram, Mangga Shaved Ice, Nasi Mangkok Blackpepper) tampil dengan badge #E2E1E5 bertuliskan 'HABIS' tanpa tombol '+', serta badge #DDE8F3 'Khusus Tanray & Siantan' pada Mie Pedas Lava (14k)."*