# Learning Paths — Draf Struktur (Agentika)

Status: **IMPLEMENTED** via `/learn-paths` (halaman index + 5 halaman jalur MDX; diperbarui 17 Desember 2026).

Draf awal ini menjadi sumber struktur; build sekarang memakai `content/learn-paths/*.mdx`. Perubahan urutan/kriteria lulus: perbarui file MDX (dan bila perlu dokumen ini), bukan berulang kali mengedit draf.

Tujuan: membentuk jalur belajar berurutan (bukan artikel terpisah) yang menghubungkan pelajaran /learn dengan artikel blog, dengan prasyarat, estimasi waktu, dan kriteria "lulus" (apa yang bisa dilakukan setelah menyelesaikan jalur). Artikel berulang antar jalur ditandai; urutan disusun dari fondasi → operasional → keputusan.

Dasar data saat ini: /learn 4 track (ai-basics 32, prompt-engineering-umkm 5, ai-automation 5, no-code-tools 5) dan blog 63 artikel. Slug di bawah nyata; "gap" = butuh artikel/lektion baru.

---

## LP-1 — Operasional Pesanan & Gudang Kecil

**Tujuan:** bisa menerima order dari >1 kanal, mencocokkan stok, mengirim, menutup kas harian, dan merekap mingguan tanpa data terpisah.
**Audiens:** pemilik/staf toko online+offline (barang fisik).
**Prasyarat:** LP-5 (dasar AI) atau setara; kebiasaan catat harian.

1. (learn) ai-automation/03-google-sheets-database-order — basis database order
2. (learn) ai-automation/04-workflow-otomatis-make-zapier — otomasi dasar
3. (learn) ai-automation/05-studi-kasus-order-otomatis — studi alur
4. (blog) otomasi-order-wa-google-sheets — order WA → sheet
5. (blog) rapikan-pesanan-multi-channel-ai — satu catatan lintas kanal + stok
6. (blog) 10-prompt-chat-ke-data-order — ekstraksi & validasi chat
7. (blog) memindahkan-data-antar-aplikasi-csv — impor/peta kolom/validasi
8. (blog) kelola-pengiriman-pesanan-ai — status, resi, paket tertunda
9. (blog) tutup-kas-harian-ai — tutup & rekonsiliasi kas
10. (blog) rekap-mingguan-usaha-ai — 5 pertanyaan + tindakan
11. (blog) 10-prompt-laporan-mingguan-operasional — paket laporan

**Estimasi:** ± 3–4 jam baca/tonton + 1 hari praktik.
**Kriteria lulus:** bisa menangani 2 kanal di 1 daftar, menutup kas harian, dan membuat rekap mingguan (1–3 tindakan).
**Lanjutan/gap:** kelola-komplain-retur-ai (return/failed); gap: "SOP antar & konfirmasi tangan" (opsional), "pengiriman lintas kota/ekspedisi" (bila relevan).

---

## LP-2 — Keuangan Kecil: Dari Harian ke Keputusan

**Tujuan:** menutup kas, mencatat utang/piutang, membaca ringkasan keuangan, dan mengevaluasi promo tanpa mencampur omzet/laba/kas.
**Audiens:** pemilik UMKM (jasa/barang), freelance.
**Prasyarat:** LP-1 (bagian kas/rekap) atau catatan harian konsisten.

1. (blog) tutup-kas-harian-ai — basis tutup & selisih
2. (blog) catat-pengeluaran-kecil-ai — pengeluaran kecil + bukti
3. (blog) rekap-mingguan-usaha-ai — ringkas & pilih tindakan
4. (blog) pisahkan-uang-usaha-pribadi-ai — kas usaha vs pribadi
5. (blog) kelola-utang-supplier-ai — tagihan, jatuh tempo, proyeksi kas
6. (blog) kelola-piutang-pelanggan-ai — bon, pembayaran sebagian, eskalasi
7. (blog) laporan-keuangan-umkm-ai — ringkasan laba (bukan kas)
8. (blog) promo-diskon-umkm-ai — kontribusi & volume kritis
9. (blog) kelola-stok-mati-ai — modal tertahan & lantai harga
10. (blog) dana-cadangan-usaha-ai — buffer/kebutuhan kas
11. (blog) pajak-umkm-sederhana-ai — hal dasar & rujukan resmi

**Estimasi:** ± 4–5 jam + latihan hitung 1 minggu.
**Kriteria lulus:** bisa menutup kas, meninjau utang/piutang, dan menjawab "apakah promo ini layak" dengan kontribusi + volume kritis.
**Lanjutan/gap:** gap: "rekonsiliasi rekening bank/mutasi", "jurnal/akuntansi dasar (debit kredit)" dan "anggaran bulanan" — baru bila relevan.

---

## LP-3 — Belajar & Pelatihan Staf (modul & kuis)

**Tujuan:** menyusun modul pendek + kuis internal, menguji ambiguitas, dan menjalankan pelatihan kecil dengan evaluasi sederhana.
**Audiens:** pemilik yang melatih staf/mitra, atau staf yang membuat materi.
**Prasyarat:** LP-5 (dasar prompt/AI) untuk bagian bantuan AI.

1. (learn) ai-basics/ai-intro — apa itu AI & batasnya
2. (learn) prompt-engineering-umkm/01-pengantar-prompt-untuk-umkm — prinsip prompt
3. (learn) prompt-engineering-umkm/02-anatomi-prompt-yang-menjual — struktur prompt
4. (learn) ai-automation/01-pengantar-otomatisasi-umkm — kapan otomasi
5. (blog) ai-modul-belajar-kuis-internal — struktur modul, aturan butir, uji
6. (blog) 10-prompt-modul-belajar-kuis — paket prompt tujuan→butir teruji
7. (blog) sop-tim-kecil-ai — prosedur yang bisa dijalankan orang lain
8. (blog) ai-audit-kerja-berulang-otomasi — audit tugas & uji otomasi
9. (blog) gemini-vs-chatgpt-balas-chat-pelanggan — pilih tool untuk CS (bila perlu)

**Estimasi:** ± 2,5–3,5 jam + susun 1 modul uji coba.
**Kriteria lulus:** menghasilkan 1 modul (tujuan+struktur) + 10 butir kuis dengan kunci/penjelasan, setelah uji ambiguitas; dan 1 SOP satu halaman.
**Lanjutan/gap:** gap: "template modul siap pakai (bagan/format)" & "evaluasi pelatihan (pre/post + umpan balik)" — bisa ditambah bila jalur dipakai aktif.

---

## LP-4 — Konten & Promosi untuk UMKM

**Tujuan:** membuat katalog/konten konsisten, membalas ulasan dengan baik, dan menjadwalkan konten + promosi secara terukur.
**Audiens:** toko/UMKM yang mempromosikan di media sosial/marketplace.
**Prasyarat:** LP-5 (dasar AI) untuk prompt/copy; LP-2 opsional untuk promo.

1. (learn) prompt-engineering-umkm/02-anatomi-prompt-yang-menjual — copy yang efektif
2. (learn) prompt-engineering-umkm/03-template-prompt-kuliner — template sektor
3. (learn) prompt-engineering-umkm/04-template-prompt-fashion-retail — template sektor
4. (learn) prompt-engineering-umkm/05-template-prompt-jasa — template jasa
5. (learn) no-code-tools/03-katalog-online-mudah — katalog tanpa coding
6. (blog) foto-produk-ai-modal-hp — foto + batas editing AI
7. (blog) canva-katalog-produk-marketplace — katalog & format kanal
8. (blog) prompt-deskripsi-produk-marketplace — 15 prompt deskripsi
9. (blog) 10-prompt-ulasan-jadi-konten — ulasan → konten (anonim)
10. (blog) 10-prompt-balasan-ulasan-komplain — balasan netral, tanpa PII
11. (blog) kelola-ulasan-pelanggan-ai — rutinitas & eskalasi
12. (blog) ai-menilai-ulasan-pelanggan-pola — pola tema (baca perlu)
13. (blog) jadwal-konten-sosmed-30-hari-ai — kalender konten
14. (blog) seo-lokal-umkm-google-maps — temuan lokal (Maps/profil)
15. (blog) iklan-meta-tiktok-ai-umkm — iklan kecil (dasar)

**Estimasi:** ± 5–6 jam (pilih 6–8 item pertama jika waktu terbatas).
**Kriteria lulus:** membuat 1 katalog/10 deskripsi, 1 jadwal 2 minggu, dan 3 balasan ulasan (publik+privat) dengan aturan fakta/privasi.
**Lanjutan/gap:** gap: "brief foto produk (brief untuk fotografer/AI)" & "paket reklame kecil (anggaran+metrik)" bila diperlukan.

---

## LP-5 — Dasar AI untuk UMKM (onboarding)

**Tujuan:** memahami kapan AI membantu/tidak, membuat prompt pertama, dan memilih tool sesuai tugas — dengan batas privasi.
**Audiens:** semua (pembuka jalur lain).
**Prasyarat:** tidak ada.

1. (learn) ai-basics/ai-intro — fondasi & batas
2. (learn) ai-basics/prompt-engineering-fundamentals — prinsip prompt
3. (learn) ai-automation/01-pengantar-otomatisasi-umkm — otomasi vs manual
4. (learn) no-code-tools/01-pengantar-no-code-umkm — no-code dasar
5. (blog) gemini-untuk-umkm-surat-email-rekap-nota — 3 tugas dasar + batas
6. (blog) gemini-vs-chatgpt-balas-chat-pelanggan — 10 skenario & rubrik
7. (blog) formula-ai-google-sheets-data-penjualan — AI di Sheets
8. (blog) perbandingan-llm-2026 — peta model/fitur (verifikasi ulang)
9. (blog) ai-audit-kerja-berulang-otomasi — audit tugas berulang

**Estimasi:** ± 2–3 jam.
**Kriteria lulus:** memilih 1 tool untuk 1 tugas, membuat prompt + 1 alur sederhana, dan menyebut batas/privasi.
**Lanjutan/gap:** gap: "latihan prompt (latihan bertahap)" & "cakap AI: privasi/data" (modul pendek) bila dibutuhkan.

---

## Konvensi & aturan jalur

- **Urutan:** fondasi (LP-5) → operasional (LP-1/LP-2) → konten/pelatihan sesuai kebutuhan. Artikel dapat dipakai lintas jalur; tanda "shared" bila dipakai >1 jalur (tutup-kas, rekap mingguan).
- **Prasyarat eksplisit** untuk setiap jalur; jangan melempar artikel tanpa konteks.
- **Kriteria lulus** harus bisa dibuktikan dengan tindakan (bukan "sudah baca").
- **Kecepatan vs kedalaman:** jalur "pilih 6–8 item" untuk versi cepat; versi penuh untuk staf/berulang.
- **Pemeliharaan:** verifikasi ulang tautan/slug & dokumentasi tool per 3–6 bulan; tandai artikel "perlu update" bila fitur/batas berubah.
- **Draft vs terbit:** dokumen ini draf; implementasi membutuhkan keputusan format (lihat di bawah).

## Rencana implementasi (opsi)

- **Opsi A (disarankan, kecil):** tambah 1 halaman /learn-paths (index) + 5 halaman jalur (MDX) yang menyusun ulang urutan di atas dengan tautan ke blog/learn; tidak mengubah isi artikel yang ada.
- **Opsi B:** tambah track "learning-paths" di /learn dengan 5 section (satu per jalur), pelajaran = link (bukan konten baru).
- **Opsi C:** hanya dokumen ini + cross-link di artikel terkait (paling murah, dampak navigasi kecil).

## Langkah berikutnya (perlu keputusan)

1. Pilih Opsi A/B/C.
2. Jika A/B: buat draft halaman jalur (struktur + urutan) → review → terbitkan; jangan lupa noindex jika belum final? (sesuai kebijakan: halaman jalur informatif, di-index bila sudah final).
3. Setelah jalur terbit: lanjut minggu 8 (2 expand + 3 baru) + siapkan gap list menjadi antrean artikel.
