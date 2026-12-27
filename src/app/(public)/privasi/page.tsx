import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi AGENTIKA: data apa yang dikumpulkan (buletin, komentar, analitik, pembatasan laju), cookie, dan cara menghubungi kami.",
  type: "website",
  canonical: "/privasi",
})

export default function PrivasiPage() {
  return (
    <section className="container py-8">
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Kebijakan Privasi
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Terakhir diperbarui: 27 Desember 2026. Pengelola situs: Agentika
            (Agentika-IDN), platform AI untuk UMKM Indonesia. Untuk pertanyaan
            data pribadi atau permintaan hak Anda, gunakan halaman{" "}
            <a href="/kontak" className="underline">
              Kontak
            </a>{" "}
            atau email{" "}
            <a href="mailto:halo@agentika.web.id" className="underline">
              halo@agentika.web.id
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">
            Data yang kami kumpulkan
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>
              <strong>Buletin:</strong> alamat email yang Anda daftarkan
              untuk buletin, disimpan lewat layanan Resend dan hanya dipakai
              untuk mengirim buletin. Anda bisa berhenti berlangganan lewat
              tautan di setiap email.
            </li>
            <li>
              <strong>Komentar:</strong> komentar di artikel memakai Giscus,
              yang berjalan di atas akun GitHub Anda. Data akun GitHub
              dikelola oleh GitHub sesuai kebijakannya sendiri.
            </li>
            <li>
              <strong>Analitik:</strong> situs ini memakai Google Analytics
              untuk memahami halaman apa yang dikunjungi, tanpa
              mengidentifikasi pengunjung secara pribadi.
            </li>
            <li>
              <strong>Pembatasan laju:</strong> untuk fitur AI (chat,
              penulis, generator prompt), alamat IP dipakai sementara hanya
              untuk membatasi jumlah permintaan per waktu, lalu kedaluwarsa
              bersama jendela batasnya. IP tidak dipakai untuk profiling.
            </li>
          </ul>
          <p className="mt-2 text-muted-foreground">
            Situs ini tidak memiliki sistem akun, jadi kami tidak menyimpan
            kata sandi atau profil pengguna.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Retensi data</h2>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>
              <strong>Alamat email buletin:</strong> disimpan selama Anda
              berlangganan dan dihapus setelah Anda berhenti berlangganan
              (tautan unsubscribe di setiap email).
            </li>
            <li>
              <strong>Komentar:</strong> tersimpan sesuai kebijakan dan
              retensi platform GitHub/Giscus; Anda bisa minta koreksi atau
              penghapusan lewat kanal kontak dengan menyebut URL halamannya.
            </li>
            <li>
              <strong>Data analitik & pembatasan laju:</strong> hanya untuk
              operasi situs; data IP untuk pembatasan laju kedaluwarsa
              bersama jendela batasnya (tidak disimpan permanen untuk
              profiling).
            </li>
          </ul>
          <p className="mt-2 text-muted-foreground">
            Kami tidak menjual data pribadi pengunjung dan tidak memberi
            data itu kepada pihak ketiga untuk tujuan iklan di luar
            penayangan iklan Google.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Hak Anda</h2>
          <p className="text-muted-foreground">
            Anda bisa meminta akses, koreksi, atau penghapusan data pribadi
            Anda yang tersimpan di situs ini (misalnya alamat email
            buletin atau komentar yang Anda kirimkan). Untuk itu, kirim
            permintaan melalui{" "}
            <a href="/kontak" className="underline">
              halaman Kontak
            </a>{" "}
            dengan menyebut data yang Anda maksud. Kami akan merespons
            sesuai kebijakan dan kewajiban hukum yang berlaku. Jika Anda
            merasa hak Anda tidak dipenuhi, Anda bisa mengajukan
            pengaduan ke otoritas perlindungan data yang berwenang di
            wilayah Anda.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Cookie</h2>
          <p className="text-muted-foreground">
            Situs memakai cookie fungsional dan analitik. Anda bisa memblokir
            cookie dari pengaturan peramban, dengan catatan beberapa fitur
            (misalnya komentar) mungkin tidak berjalan penuh. Jika di masa
            depan situs menampilkan iklan Google AdSense, Google dan
            mitranya dapat menggunakan cookie untuk penayangan iklan sesuai
            Kebijakan Privasi Google.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Tautan pihak ketiga</h2>
          <p className="text-muted-foreground">
            Halaman tool menautkan ke situs resmi masing-masing tool, dan
            situs ini menautkan ke X dan GitHub. Kebijakan privasi situs
            tujuan berlaku masing-masing dan di luar kendali kami.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Perubahan kebijakan</h2>
          <p className="text-muted-foreground">
            Kebijakan ini dapat diperbarui sewaktu-waktu; tanggal di atas
            menunjukkan versi terakhir. Pertanyaan soal kebijakan ini bisa
            dikirim lewat{" "}
            <Link href="/kontak" className="text-primary hover:underline">
              halaman kontak
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
