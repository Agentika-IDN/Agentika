# Kurikulum `/learn` 2026 — Draf Pengembangan Materi Pembelajaran (Agentika)

Status: **IMPLEMENTED** (25 Desember 2026 — 3 track baru 16 pelajaran + 4 stub `ai-basics` lepas `noindex` + 5 pelajaran `prompt-engineering-umkm` diekspansi + LP-6 `/learn-paths/06-ai-agents-dan-vibe-coding`).

## Audit inventaris `/learn` saat ini (47 pelajaran, 4 track)

| Track | Jumlah | Panjang saat ini | Kondisi |
|---|---:|---|---|
| `ai-automation` | 5 | 1.011–1.537 kata | Padat & siap pakai |
| `no-code-tools` | 5 | 971–1.444 kata | Padat & siap pakai |
| `prompt-engineering-umkm` | 5 | 340–571 kata | Tipis — perlu ekspansi ke ~900–1.100 kata + latihan |
| `ai-basics` | 32 | 111–853 kata | Campuran; 4 pelajaran masih stub `[noindex]` (`ai-ethics-dan-responsible`, `data-dan-pipeline-ml`, `evaluasi-model-ai`, `machine-learning-overview`) |

---

## Usulan Track Baru Berdasarkan Tren AI 2026

Tiga gelombang utama pemakaian AI praktis saat ini (terutama untuk UMKM, kreator, dan tim kecil): **Agentic AI & MCP**, **AI Coding / Vibe Coding**, dan **Reasoning + Multimodal AI**. Semua materi disusun berbahasa Indonesia, praktis, ada latihan + contoh terukur, tanpa klaim hasil bombastis.

### Track Baru 1 — `ai-agents-praktis` (AI Agents, MCP & Otomasi Cerdas — 6 pelajaran)
*Kenapa sekarang:* AI bergerak dari sekadar chat tanya-jawab menjadi agent yang bisa memanggil tool, membaca spreadsheet/email, dan menjalankan alur kerja dengan pengawasan manusia (*human-in-the-loop*).

1. `01-chatbot-vs-ai-agent` — Bedanya chatbot biasa, workflow otomatis, dan AI agent (kapan butuh agent, kapan cukup otomatisasi sederhana).
2. `02-mengenal-mcp-dan-tool-calling` — Model Context Protocol (MCP) & cara AI terhubung aman ke Google Sheets, Notion, kalender, dan database toko.
3. `03-membangun-agent-tanpa-coding-n8n` — Merancang alur AI agent sederhana (triage pesan, klasifikasi order, draf balasan) dengan n8n / Make.
4. `04-human-in-the-loop-dan-guardrails` — Batas aman agent untuk bisnis: persetujuan sebelum kirim/bayar, cegah halusinasi harga, dan log audit.
5. `05-evaluasi-dan-biaya-ai-agent` — Menghitung biaya token, mengukur akurasi tugas rutin, dan kapan mematikan otomatisasi.
6. `06-studi-kasus-agent-operasional-umkm` — Simulasi end-to-end: agent asisten admin pesanan + rekap harian dengan cek manusia.

### Track Baru 2 — `vibe-coding-umkm` (Bikin Tools & Web Bisnis dengan AI Coding — 5 pelajaran)
*Kenapa sekarang:* Pemilik usaha/tim kecil kini banyak membuat kalkulator HPP, landing page katalog, atau mini-dashboard internal sendiri memakai AI coding assistant (Cursor, Claude Code, Codex, v0/Bolt) tanpa latar belakang programmer penuh.

1. `01-pengantar-vibe-coding-untuk-bisnis` — Apa yang realistis dibuat sendiri (kalkulator margin, katalog statis, form) vs kapan tetap butuh developer.
2. `02-menulis-spesifikasi-sebelum-prompt-kode` — Menulis spec 1 halaman (tujuan, input, output, aturan hitung) agar hasil kode AI tidak berantakan.
3. `03-workflow-iterasi-dan-debugging-dengan-ai` — Cara menguji hasil, membaca pesan error, dan meminta perbaikan spesifik tanpa merusak fitur lain.
4. `04-keamanan-dasar-aplikasi-hasil-ai` — Jangan taruh API key di frontend, validasi input, dan larangan menyimpan data sensitif pelanggan sembarangan.
5. `05-deploy-tools-internal-gratis-dan-murah` — Publikasi prototipe ke Cloudflare Pages / Vercel / GitHub Pages + cara merawatnya.

### Track Baru 3 — `multimodal-dan-reasoning-ai` (Reasoning Models, Voice, Visual & Riset Dokumen — 5 pelajaran)
*Kenapa sekarang:* Pemilihan model kini terbelah antara model cepat (*fast/mini*) vs model penalaran (*reasoning*), ditambah lonjakan pemakaian NotebookLM/riset dokumen panjang, voice-to-notes, dan visual produk AI.

1. `01-reasoning-model-vs-model-cepat` — Kapan pakai model penalaran (audit angka, struktur SOP, analisis tabel) vs model cepat (draf chat, ringkas singkat).
2. `02-riset-dokumen-panjang-dan-notebooklm` — Mengolah katalog supplier, peraturan resmi, atau catatan rapat menjadi ringkasan terverifikasi dengan sitasi sumber.
3. `03-ai-suara-dan-transkrip-rapat-usaha` — Mengubah rekaman briefing tim atau catatan suara pemilik menjadi daftar tindakan (action items) tanpa bocor data pribadi.
4. `04-ai-visual-dan-video-produk-yang-jujur` — Pemanfaatan AI gambar/video untuk latar & variasi iklan sambil menjaga akurasi produk dan kepatuhan platform.
5. `05-workflow-multimodal-harian-umkm` — Menggabungkan teks, foto nota/produk, dan suara dalam satu alur kerja mingguan yang terukur.

---

## Usulan Perbaikan Track Lama (agar tidak ada konten tipis di `/learn`)

- **Gelombang A (perbaikan cepat):** isi penuh 4 stub `[noindex]` di `ai-basics` (`ai-ethics-dan-responsible`, `data-dan-pipeline-ml`, `evaluasi-model-ai`, `machine-learning-overview`) lalu lepas flag `noindex: true` agar masuk sitemap & memperkuat kualitas situs.
- **Gelombang B:** ekspansi 5 pelajaran di `prompt-engineering-umkm` (dari 340–571 kata → ~950–1.100 kata) dengan contoh input/output nyata dan latihan.

## Urutan eksekusi yang disarankan (setelah kamu setujui)

1. **Batch Learn 1:** Track baru `ai-agents-praktis` (6 pelajaran) — tren paling dicari di 2026.
2. **Batch Learn 2:** Track baru `vibe-coding-umkm` (5 pelajaran).
3. **Batch Learn 3:** Track baru `multimodal-dan-reasoning-ai` (5 pelajaran).
4. **Batch Learn 4:** Perbaikan 4 stub `[noindex]` `ai-basics` + ekspansi 5 pelajaran `prompt-engineering-umkm`.
5. **Integrasi:** Tambahkan jalur baru ke `/learn-paths` (LP-6 AI Agents & Vibe Coding).
