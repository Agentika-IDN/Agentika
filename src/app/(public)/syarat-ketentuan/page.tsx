import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Syarat dan Ketentuan",
  description:
    "Syarat penggunaan situs Agentika, termasuk penggunaan konten, batas tanggung jawab, tautan pihak ketiga, dan perubahan layanan.",
  type: "website",
  canonical: "/syarat-ketentuan",
})

export default function SyaratKetentuanPage() {
  return (
    <section className="container py-8">
      <article className="max-w-3xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Syarat dan Ketentuan
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Terakhir diperbarui: 7 Desember 2026.
          </p>
          <p className="mt-4 text-muted-foreground">
            Dengan mengakses Agentika, Anda menyetujui syarat penggunaan di
            halaman ini. Jika tidak setuju, hentikan penggunaan situs.
          </p>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Penggunaan konten</h2>
          <p className="text-muted-foreground">
            Anda boleh membaca, menyimpan, dan membagikan tautan konten untuk
            penggunaan pribadi atau internal usaha. Menyalin artikel secara
            penuh, menerbitkan ulang tanpa izin, menghapus atribusi, atau menjual
            konten Agentika sebagai produk sendiri tidak diperbolehkan.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Tanggung jawab pengguna</h2>
          <p className="text-muted-foreground">
            Anda bertanggung jawab memeriksa kecocokan informasi sebelum membuat
            keputusan usaha, pajak, hukum, keuangan, atau keamanan. Jangan gunakan
            contoh prompt untuk memproses data yang tidak berhak Anda bagikan.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Ketersediaan layanan</h2>
          <p className="text-muted-foreground">
            Kami dapat memperbarui, menambah, menangguhkan, atau menghentikan
            bagian situs untuk pemeliharaan, keamanan, atau perubahan produk.
            Kami berusaha menjaga situs tersedia, tetapi tidak menjamin layanan
            selalu bebas gangguan.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Tautan dan layanan pihak ketiga</h2>
          <p className="text-muted-foreground">
            Penggunaan tools, platform, dan situs pihak ketiga tunduk pada syarat
            masing-masing penyedia. Agentika tidak bertanggung jawab atas
            perubahan harga, kehilangan data, atau gangguan layanan pihak ketiga.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Perubahan syarat</h2>
          <p className="text-muted-foreground">
            Syarat dapat diperbarui. Tanggal di bagian atas menunjukkan versi
            terbaru. Penggunaan situs setelah pembaruan berarti Anda menerima
            versi yang berlaku.
          </p>
        </section>

        <p className="text-muted-foreground">
          Pertanyaan tentang syarat ini dapat dikirim melalui{" "}
          <Link href="/kontak" className="text-primary hover:underline">
            halaman kontak
          </Link>
          .
        </p>
      </article>
    </section>
  )
}
