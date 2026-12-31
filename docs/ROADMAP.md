# 🗺️ ROADMAP — AGENTIKA

> **Platform AI untuk UMKM Indonesia: otomatisasi kerja & side hustle dengan AI.**
> Roadmap ini ditulis ulang pada Oktober 2026 setelah repositioning dari web3ai-hub.
> Setiap fase menghasilkan versi yang *shippable* dan dapat menghasilkan traffic/revenue.
>
> Live: [agentika.web.id](https://www.agentika.web.id) · Stack: Next.js 16 + React 19 + TypeScript + Tailwind v4, konten MDX, deploy Cloudflare Workers.
> Diperbarui: 31 Desember 2026.

---

## Status Legend

| Status | Simbol |
|--------|--------|
| Selesai | ✅ |
| Sebagian / sedang berjalan | 🔄 |
| Direncanakan | 📋 |
| Ide / Backlog | 💡 |
| Dibuang saat pivot | 🗑️ |

---

## 📍 Posisi Saat Ini (Desember 2026)

Situs sudah **live dan fungsional**. Fondasi teknis, konten inti, dan endpoint AI dasar sudah terpasang di produksi; fokus berikutnya adalah
**konsistensi konten, optimasi SEO/CWV, aktivasi monetisasi penuh, dan pengalaman AI**.

| Area | Status |
|------|--------|
| Blog (81 artikel ID terbit, MDX, URL flat /blog/slug, hashtag, SEO) | ✅ |
| Learn — 63 lesson di 7 track (ai-basics 32, ai-agents-praktis 6, dan empat track 5) plus 6 learning path | ✅ |
| AI Tools Directory (113 tools, 8 kategori, filter, halaman detail, dan bandingkan) | ✅ |
| FAQ, newsletter (Resend), mobile nav, dark mode | ✅ |
| Search hashtag (/search) — via menu hamburger | ✅ |
| AdSense (`ads.txt`, CSP & trust pages sudah live; menunggu persetujuan penuh/slot aktif) | 🔄 |
| AI features (`/api/learn-chat`, `/api/ai-writer`, `/api/prompt-generator` aktif via Workers AI + Upstash rate limit) | 🔄 |

---

## Phase 0 — Foundation ✅ SELESAI

- ✅ Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui
- ✅ Deploy Cloudflare Workers + domain agentika.web.id
- ✅ Security headers (CSP, HSTS, X-Frame-Options, dll)
- ✅ SEO dasar: sitemap dinamis, robots.txt, OG image generator, canonical URL
- ✅ Google Analytics 4
- ✅ Dark/light mode, hamburger menu, mobile bottom nav, footer
- ✅ Konten 100% berbahasa Indonesia, fokus UMKM (duplikat EN di-unpublish, kategori Web3 dihapus)

---

## Phase 1 — Content Engine ✅ SELESAI (Q4 2026)

> **Goal:** Jadi rujukan konten AI praktis untuk UMKM Indonesia. Konten adalah SEO.

### Blog
- ✅ MDX pipeline, listing, detail, hashtag/tag
- ✅ URL blog flat (`/blog/<slug>`) + redirect 301 dari URL kategori lama
- ✅ Tampilan kategori dihapus (badge & filter); navigasi artikel via hashtag
- ✅ Halaman `/search` dengan pencarian hashtag (#tag) & kata kunci
- ✅ Syntax highlighting (Shiki), reading time, newsletter CTA
- ✅ **81 artikel ID terbit** — mencakup tutorial, template prompt, studi kasus UMKM, side hustle, dan sesi tren bulanan
  - Batch minggu 10–12 menambah 2 expand + 3 new per minggu, plus gap queue 5 artikel
  - Contoh: otomatisasi order, prompt template per jenis usaha, studi kasus simulasi, dan analisis tren Google Trends
- 📋 Konsistensi editorial: 2 artikel/minggu (rutin berikutnya)

### Learn Tracks
- ✅ Struktur GitBook-style: sidebar, prev/next navigation
- ✅ Track **AI Basics** (32 materi: AI intro, prompt engineering, LLM & API, RAG, fine-tuning, AI agents, etika)
- ✅ Track **Prompt Engineering untuk UMKM** (5 lesson: dasar prompt, formula 5 elemen, template kuliner/fashion/jasa, dan ekspansi akhir 2026)
- ✅ Track **AI Automation** (5 lesson: pengantar, WA Business, Sheets, Make/Zapier, studi kasus)
- ✅ Track **No-Code Tools** (5 lesson: pengantar, landing page, katalog, chatbot, form order)
- ✅ Track **AI Agents Praktis** (6 lesson), **Vibe Coding UMKM** (5), dan **Multimodal dan Reasoning AI** (5)
- ✅ **6 learning path** dengan urutan, kriteria lulus, dan peta gap
- ✅ Progress tracker sederhana (localStorage — tombol tandai selesai + progress bar per track)

**Deliverable tercapai:** 81 artikel, 7 track learn lengkap, dan 6 learning path. 🎉

---

## Phase 2 — AI Tools Directory+ 🔄 (Q4 2026 – Q1 2027)

> **Goal:** Direktori AI tools terlengkap untuk UMKM Indonesia.

- ✅ 113 tools, 8 kategori, filter client-side, featured tools, pricing badge
- ✅ Halaman detail per tool (fitur utama, pro/kontra, alternatif, dan link) serta halaman bandingkan maksimal 3 tool
- 📋 Tambah koleksi hingga **150+ tools**, prioritaskan tools yang relevan untuk UMKM
- 🔄 Badge "Baru minggu ini" dan kurasi "Pilihan untuk UMKM" sudah ada di data; dikelola per batch dan perlu pemeriksaan berkala

**Deliverable:** Direktori 150+ tools dengan halaman detail & compare. 🛠️

---

## Phase 3 — Monetisasi 📋 (Q1 2027)

> **Goal:** Revenue stream pertama berjalan.

- 🔄 Google AdSense: komponen `AdSlot` + konfigurasi per section sudah ada; `ads.txt` live dengan publisher ID
- ✅ Perbaikan konflik CSP vs AdSense (domain googleads/googlesyndication) sudah masuk main 27 Des 2026
- 📋 Aktivasi Publisher ID + slot ID production dan menyetel kebijakan iklan
- 📋 Program affiliate terstruktur: tracking klik, laporan konversi
- 📋 Sponsored listing untuk AI tools (paid featured)
- 📋 Media kit / rate card sederhana

**Deliverable:** AdSense aktif + affiliate berjalan. 💰

---

## Phase 4 — AI Features 📋 (Q1–Q2 2027)

> **Goal:** Maksimalkan fitur AI berbasis Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) yang sudah terpasang di produksi.

Endpoint API (`/api/learn-chat`, `/api/ai-writer`, `/api/prompt-generator`) dan variabel produksi (`AI_CHAT_ENABLED`, `AI_WRITER_ENABLED`, `PROMPT_GENERATOR_ENABLED`) sudah aktif dengan rate limit Upstash Redis.

- 🔄 **AI Chat Sidebar di Learn** — endpoint aktif; evaluasi kualitas & UX lanjutan
- 🔄 **AI Writer** — endpoint aktif; integrasi alur editorial lanjutan
- 🔄 **Template Prompt Generator** — endpoint aktif; perluas template per industri UMKM
- 🔄 Rate limiting & guardrail biaya per fitur (Upstash Redis)

**Deliverable:** 3 fitur AI stabil dan terpantau biayanya. 🤖

---

## Phase 5 — Growth & Engagement 📋 (Q2 2027+)

> **Goal:** Tumbuhkan traffic organik dan retensi.

- 🔄 Global search: pencarian hashtag blog (`/search`) ✅; cakupan learn + tools (Fuse.js) belum 📋
- 📋 Newsletter automation: welcome series + weekly digest (Resend)
- 📋 Komentar artikel (Giscus — berbasis GitHub Discussions)
- 📋 SEO scale: internal linking otomatis, schema markup lanjutan, Core Web Vitals audit
- 📋 Komunitas: channel Telegram/Discord untuk UMKM
- 📋 Kuis "AI readiness" untuk UMKM → rekomendasi track belajar personal

**Deliverable:** Search + newsletter automation + komunitas aktif. 📈

---

## 🗑️ Dibuang Saat Pivot (tidak dikerjakan)

Item-item dari roadmap web3ai-hub lama yang **sengaja tidak dibawa**:

- Airdrop Hub + step tracker + bounty board
- Track Web3 (Blockchain Basics, DeFi, NFT, DAO)
- Admin dashboard + NextAuth + Prisma/Neon database
- Deploy Vercel, Umami analytics
- Wallet connect, live crypto price

*Jika suatu saat dibutuhkan kembali, akan dievaluasi sebagai proyek terpisah.*

## 📈 Log Status (Okt–Des 2026)

| Periode | Yang selesai |
|---|---|
| Minggu 10–12 (25–27 Des 2026) | 2 expand + 3 new per minggu, gap queue 5 artikel, dan draft kurikulum `/learn` 2026 |
| Batch learn 1–4 (25–26 Des 2026) | Tiga track baru (`ai-agents-praktis` 6, `vibe-coding-umkm` 5, `multimodal-dan-reasoning-ai` 5), empat stub `ai-basics` diisi, serta ekspansi prompt-engineering dan learning path LP-6 |
| 24 Des 2026 | Learning path v1 jadi enam jalur, implementasi `/learn-paths`, dan link navbar mobile |
| 27 Des 2026 | Perbaikan trust/CSP AdSense dan deploy produksi sukses |
| 28 Des 2026 | Artikel "AI untuk UMKM Melonjak Sejak 15 Desember" diterbitkan; Make, Kit, dan Loom ditambahkan ke direktori tools |

---

## Prioritas Fitur (MoSCoW)

### Must Have (3 bulan ke depan)
- Konten: 81 artikel ID, 7 learn track lengkap, dan 6 learning path
- AI Tools: halaman detail + compare, dan jalur menuju 150+ tools
- Monetisasi: AdSense aktif (CSP fix sudah masuk; aktivasi publisher masih pending)

### Should Have
- AI chat sidebar di Learn
- Global search
- Progress tracker learn

### Could Have
- AI Writer untuk tim konten
- Komentar (Giscus)
- Newsletter automation

### Won't Have
- Airdrop Hub / fitur crypto
- Mobile app native
- Forum diskusi
- User accounts & login (konten tetap publik tanpa auth)

---

*Roadmap ini adalah dokumen hidup. Prioritas dapat berubah berdasarkan feedback pengguna dan data traffic.*
*Ditulis ulang Oktober 2026 — menggantikan roadmap web3ai-hub versi sebelumnya.*
