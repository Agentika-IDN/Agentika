import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Kebijakan Editorial",
  description:
    "Cara Agentika menulis, menguji, memeriksa klaim, memperbarui artikel, dan menangani koreksi untuk konten AI dan UMKM.",
  type: "website",
  canonical: "/kebijakan-editorial",
})

export default function KebijakanEditorialPage() {
  return (
    <section className="container py-8">
      <article className="max-w-3xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Kebijakan Editorial
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Terakhir diperbarui: 7 Desember 2026.
          </p>
          <p className="mt-4 text-muted-foreground">
            Agentika menerbitkan panduan AI, otomatisasi, dan operasional untuk
            UMKM Indonesia. Kebijakan ini menjelaskan bagaimana artikel dibuat,
            diuji, diperbarui, dan dikoreksi.
          </p>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Siapa yang menulis</h2>
          <p className="text-muted-foreground">
            Konten Agentika disunting oleh Abraham Yusuf, pengembang web dan
            praktisi otomatisasi AI. Nama penulis ditampilkan pada artikel dan
            terhubung ke halaman Tentang. AI dapat membantu membuat outline,
            merapikan bahasa, atau membandingkan format, tetapi keputusan
            editorial dan verifikasi akhir dilakukan manusia.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Standar bukti</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Harga dan fitur tool diperiksa ke halaman resmi saat artikel diperbarui.</li>
            <li>Informasi pajak, hukum, dan kebijakan platform diarahkan ke sumber resmi.</li>
            <li>Angka estimasi diberi label dan disertai asumsi atau cara hitung.</li>
            <li>Klaim omzet, ROI, views, atau konversi tidak diterbitkan sebagai fakta tanpa bukti.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Studi kasus</h2>
          <p className="text-muted-foreground">
            Setiap studi kasus diberi label sebagai wawancara terverifikasi,
            uji mandiri Agentika, atau simulasi ilustratif. Simulasi tidak
            ditulis seolah-olah berasal dari narasumber nyata. Wawancara yang
            memuat angka harus menjelaskan sumber data dan tanggal wawancara.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Privasi dan penggunaan AI</h2>
          <p className="text-muted-foreground">
            Data pelanggan, dokumen rahasia, nomor rekening, password, dan data
            identitas tidak boleh dimasukkan ke layanan AI publik untuk membuat
            artikel. Tangkapan layar yang diterbitkan harus menyamarkan data
            pribadi.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Pembaruan dan koreksi</h2>
          <p className="text-muted-foreground">
            Artikel yang berubah substansial diberi tanggal pembaruan. Jika ada
            kesalahan, pembaca dapat mengirim tautan artikel, bagian yang salah,
            dan sumber koreksi melalui halaman kontak. Koreksi yang tervalidasi
            akan diterapkan secepatnya.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Konten komersial</h2>
          <p className="text-muted-foreground">
            Jika artikel memuat tautan afiliasi atau kerja sama berbayar,
            statusnya akan dinyatakan dengan jelas. Hubungan komersial tidak
            boleh mengubah penilaian terhadap kekurangan, risiko, atau alternatif
            sebuah tool.
          </p>
        </section>

        <p className="text-muted-foreground">
          Koreksi dan pertanyaan editorial dapat dikirim melalui{" "}
          <Link href="/kontak" className="text-primary hover:underline">
            halaman kontak
          </Link>
          .
        </p>
      </article>
    </section>
  )
}
