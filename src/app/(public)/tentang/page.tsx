import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Tentang Agentika",
  description:
    "Agentika adalah platform AI untuk UMKM Indonesia: tools AI, tutorial otomatisasi, dan panduan operasional yang diperiksa sebelum diterbitkan.",
  type: "website",
  canonical: "/tentang",
})

export default function TentangPage() {
  return (
    <section className="container py-8">
      <article className="max-w-3xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tentang Agentika
          </h1>
          <p className="mt-4 text-muted-foreground">
            Agentika adalah platform AI untuk UMKM Indonesia. Isinya direktori
            tools AI, tutorial otomatisasi, learning tracks, dan panduan
            operasional yang membantu pemilik usaha bekerja lebih rapi tanpa
            hype dan tanpa janji hasil instan.
          </p>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Untuk siapa</h2>
          <p className="text-muted-foreground">
            Agentika dibuat untuk pemilik usaha kecil, pebisnis online, dan
            pekerja mandiri yang ingin menyelesaikan pekerjaan spesifik:
            membalas chat pelanggan, merapikan pesanan, mencatat kas, mengelola
            stok, membuat konten, atau menguji side hustle dengan biaya terukur.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Cara kami bekerja</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>
              Artikel dimulai dari masalah kerja yang nyata, lalu ditutup dengan
              langkah dan checklist yang bisa diuji.
            </li>
            <li>
              Studi kasus diberi label sebagai wawancara terverifikasi, uji
              mandiri, atau simulasi ilustratif.
            </li>
            <li>
              Harga, fitur, aturan, dan klaim angka diperiksa sebelum diterbitkan.
              Estimasi harus menyebut asumsi atau cara hitung.
            </li>
            <li>
              AI boleh membantu outline dan penyuntingan, tetapi pemeriksaan dan
              keputusan akhir dilakukan manusia.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Pengelola dan editor</h2>
          <p className="text-muted-foreground">
            Agentika dikelola oleh Abraham Yusuf, pengembang web dan praktisi
            otomatisasi AI yang membangun panduan untuk penggunaan AI secara
            praktis di operasional UMKM. Profil kode dan aktivitas pengembangan
            tersedia di{" "}
            <Link
              href="https://github.com/abraham-yusuf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Yang bukan kami</h2>
          <p className="text-muted-foreground">
            Agentika bukan penasihat hukum, pajak, keuangan, atau kesehatan.
            Informasi di situs ini bersifat edukasi. Pembaca tetap perlu
            memeriksa sumber resmi dan berkonsultasi dengan profesional ketika
            keputusan memiliki risiko tinggi.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Koreksi dan kerja sama</h2>
          <p className="text-muted-foreground">
            Kami menerima koreksi yang menyertakan tautan artikel, bagian yang
            salah, dan sumber pembanding. Baca{" "}
            <Link href="/kebijakan-editorial" className="text-primary hover:underline">
              Kebijakan Editorial
            </Link>{" "}
            atau kirim pesan melalui{" "}
            <Link href="/kontak" className="text-primary hover:underline">
              halaman kontak
            </Link>
            .
          </p>
        </section>
      </article>
    </section>
  )
}
