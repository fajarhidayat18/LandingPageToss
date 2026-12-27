AGENTS.md — TOSS Cafe (Est. 2015 • #TOSSupyourday)

Untuk Seluruh AI Coding Agents (Cursor, Claude Code, Codex, Antigravity, Gemini CLI, Windsurf, Copilot):
File ini adalah aturan wajib tingkat repositori. Baca dokumen ini dan rujuk file spesifikasi terkait sebelum merencanakan, menulis, atau merefaktor kode apa pun.

1. Project Identity & Context Routing

Brand: TOSS Cafe (Est. 2015, tagline #TOSSupyourday, terinspirasi dari gestur high-five / tos).

Bahasa UI: 100% Bahasa Indonesia (nada hangat, akrab, ramah mahasiswa WFC & keluarga — Warm Everyday Hangout).

Aset Logo Resmi: /public/images/toss-logo.png (atau .svg). JANGAN mengganti logo resmi dengan teks wordmark generik atau ikon placeholder.

Konversi Utama: Reservasi meja + pre-order multi-cabang (>4 cabang) + Lean 3D Seat Picker → Redirect WhatsApp (wa.me).

Peta Spesifikasi (Baca Sesuai Tugas, Jangan Menebak)

PRD.md — Product requirements, acceptance criteria, & edge cases.

docs/toss-spec/00_PROJECT_INDEX.md — Global anchors & context router.

docs/toss-spec/01_DESIGN_SYSTEM.md — Token warna 60-30-10, tipografi, radius, & aturan kontras.

docs/toss-spec/02_WIREFRAME_UX_SPEC.md — Ritme 13 seksi & layout Desktop (1440px) + Mobile (390px).

docs/toss-spec/03_MENU_CATALOG.md — Source of truth tunggal untuk 91 menu + 18 Extras.

docs/toss-spec/05_FULLSTACK_HANDOFF.md — Arsitektur Next.js, TypeScript interfaces, Zustand store, & buildTossWhatsAppUrl().

2. Tech Stack & Architectural Conventions

Framework: Next.js (App Router) + React + TypeScript (strict: true).

Styling: Tailwind CSS + CSS Custom Properties dari 01_DESIGN_SYSTEM.md (tidak boleh ada hardcoded #fff, #000, atau hex acak di luar palet).

State Management: Zustand (src/store/useTossStore.ts) sebagai sumber tunggal untuk selectedBranch, cart, bookingDraft, dan seat3D.

Icons: lucide-react (konsisten stroke width 1.75 atau 2).

Typography: Plus Jakarta Sans (display/headings, Bold/ExtraBold, tracking -0.02em) + Inter (body/UI, Regular/Medium, line-height 1.55).

Component Boundaries:

Gunakan Server Components secara default untuk halaman & pembacaan data statis.

Tambahkan "use client" hanya pada komponen interaktif (Platter, Table Builder, Modals, 3D Picker, Split Slider, Zustand consumers).

Jangan menggabungkan data menu hardcoded ke dalam JSX komponen — selalu impor dari src/data/menu.ts dan src/data/branches.ts.

3. Non-Negotiable Design Guardrails (Refined Heritage 60-30-10)

Agen WAJIB menolak atau langsung memperbaiki kode yang melanggar aturan berikut:

Disiplin Rasio 60-30-10:

60% Dominan: Nebulous Base (#B6B5C0) & Soft Mist (#F4F3F6).

30% Sekunder: Inca Gold (#A56B1C) & Inca Soft (#F7EDDE) dengan border #E7BF88.

10% Aksen: Poseidon (#173A5E) KHUSUS CTA utama, headline utama di atas terang, tab/pill aktif, handle slider, & footer ringkas (#112B46).

NO PURE WHITE / NO PURE BLACK:

DILARANG memakai #FFFFFF, #fff, bg-white, text-white, #000000, #000, bg-black, atau text-black.

Gunakan selalu token surface-light (#F4F3F6) dan text-primary (#0D1F33).

FORBIDDEN CONTRAST PAIRING:

DILARANG menempatkan teks kecil atau tombol #173A5E tanpa bingkai langsung di atas latar #A56B1C (kontras hanya 2.6:1).

Di dalam blok #A56B1C, pakai teks #F4F3F6, eyebrow #E7BF88, dan tombol #F4F3F6 berteks #173A5E (atau border 1.5px solid #F4F3F6).

Strict Radii & Shadows:

Tombol & Input Form: wajib 8px (rounded-lg).

Kartu, Modal, Drawer, Footer: 12px–16px (rounded-xl / rounded-2xl).

Shadow selalu bernuansa Poseidon (rgba(13, 31, 51, 0.08–0.14)), bukan hitam murni.

4. Data Integrity & Business Logic Rules

Menu Immutability: Jangan mengubah nama, harga k, atau jumlah dari 91 item menu + 18 Extras di 03_MENU_CATALOG.md.

Status HABIS (SOLD OUT): 5 item default (Nasi Gulai Ayam, Roti Canai Ayam, Nasi Mangkok Ayam Saos Blackpepper, Bakmie Siram, Mangga Shaved Ice) harus tampil dengan badge #E2E1E5 / #504F5F bertuliskan "HABIS" dan tombol tambah dinonaktifkan.

Eksklusivitas Cabang:

Mie Pedas Lava Gurih & Manis (14k) → hanya ["tanray", "siantan"].

Nasi Mangkok KuNyah (Kulit Renyah) (22k) → hanya ["pinyuh", "ketapang", "siantan", "tanray"].

Special Ramadhan & Bonus: Pertahankan label "Special Ramadhan" dan badge "Gratis Mainan" pada Kids Chicken Bento (26k).

WhatsApp URL Safety: Selalu encode pesan melalui encodeURIComponent() di src/lib/whatsapp.ts dan pastikan berfungsi baik saat keranjang berisi item maupun kosong.

5. Installed Agent Skills Protocol (Kapan Memanggil Skill)

Jika skill berikut terpasang di lingkungan agen (.agents/skills/ atau global), gunakan secara otomatis pada tahap yang sesuai:

Google Stitch Sync (google-labs-code/stitch-skills):

Gunakan stitch::manage-design-system saat sinkronisasi 01_DESIGN_SYSTEM.md ke Stitch.

Gunakan stitch::react-components saat mengekspor/mengonversi layar Stitch ke komponen React/Next.js.

Visual Craft & Anti-Slop (impeccable):

Setelah membangun komponen UI, jalankan /impeccable critique dan /impeccable audit untuk mendeteksi AI slop, padding sempit, atau kontras lemah.

Gunakan /impeccable polish atau /impeccable layout sebelum rilis — selalu hormati aturan 60-30-10 TOSS (The Brief Wins); jangan pernah mengganti palet warna atau font yang sudah dikunci.

Web Standards & React Performance (vercel-labs/agent-skills):

Jalankan web-design-guidelines untuk mengaudit aksesibilitas, fokus keyboard, form UX, dan semantik HTML.

Terapkan aturan vercel-react-best-practices dan vercel-composition-patterns (hindari waterfall fetch, hindari prop drilling/boolean explosion, optimasi next/image).

Live Browser Verification (playwright-cli / Browser MCP):

Verifikasi hasil render pada viewport Desktop 1440×900 dan Mobile 390×844 sebelum menyatakan tugas selesai.

6. Verification Checklist (Wajib Sebelum Menyelesaikan Tugas)

Sebelum mengakhiri sesi coding atau membuat PR, agen WAJIB menjalankan dan memverifikasi:

# 1. Cek tidak ada warna terlarang (#fff/#000/bg-white/bg-black) di src/
grep -rnE "(#ffffff|#fff\b|#000000|#000\b|bg-white|text-white|bg-black|text-black)" src/ || echo "CLEAN: Zero forbidden colors"

# 2. Typecheck & Production Build
npx tsc --noEmit
npm run lint
npm run build


[ ] 0 error TypeScript, ESLint, dan Next.js build.

[ ] 0 kemunculan #FFFFFF/#000000 di src/.

[ ] 100% teks UI berbahasa Indonesia alami.

[ ] Alur end-to-end teruji: Ganti Cabang → Tambah Menu + Topping → Pilih Meja 3D → Preview Drawer → Valid wa.me URL.

[ ] Tidak ada horizontal scroll di 390px, dan BottomMarquee tidak menutupi tombol sticky mobile.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
