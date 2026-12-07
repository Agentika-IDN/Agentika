import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Disclaimer",
  description:
    "Batas penggunaan informasi Agentika untuk AI, bisnis, keuangan, pajak, hasil simulasi, harga tools, dan tautan pihak ketiga.",
  type: "website",
  canonical: "/disclaimer",
})

export default function DisclaimerPage() {
  return (
    <section className="container py-8">
      <article className="max-w-3xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Disclaimer
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Terakhir diperbarui: 7 Desember 2026.
          </p>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Informasi umum</h2>
          <p className="text-muted-foreground">
            Konten Agentika bersifat edukasi dan informasi umum. Konten tidak
            menggantikan nasihat profesional di bidang hukum, pajak, akuntansi,
            keuangan, kesehatan, atau keamanan data.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Hasil dan simulasi</h2>
          <p className="text-muted-foreground">
            Hasil usaha dipengaruhi harga, lokasi, kualitas produk, permintaan,
            kemampuan eksekusi, dan banyak faktor lain. Simulasi, contoh angka,
            dan estimasi bukan jaminan omzet, laba, penghematan, konversi, atau
            pendapatan tertentu.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Tools AI</h2>
          <p className="text-muted-foreground">
            Output AI dapat salah, kedaluwarsa, atau tidak sesuai konteks.
            Periksa kembali harga, aturan platform, hasil hitung, dan klaim
            sebelum dipakai untuk keputusan usaha. Jangan memasukkan password,
            KTP, data rekening, atau data pelanggan sensitif ke layanan AI publik.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Harga dan layanan pihak ketiga</h2>
          <p className="text-muted-foreground">
            Harga, paket, kuota, dan fitur pihak ketiga dapat berubah tanpa
            pemberitahuan kepada Agentika. Selalu periksa situs resmi sebelum
            berlangganan atau membayar.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Tautan eksternal</h2>
          <p className="text-muted-foreground">
            Tautan ke situs lain diberikan untuk kemudahan pembaca. Agentika
            tidak mengendalikan isi, keamanan, atau kebijakan situs tujuan.
          </p>
        </section>

        <p className="text-muted-foreground">
          Jika menemukan informasi yang perlu dikoreksi, kirim detailnya melalui{" "}
          <Link href="/kontak" className="text-primary hover:underline">
            halaman kontak
          </Link>
          .
        </p>
      </article>
    </section>
  )
}
