import type { Metadata } from "next"
import { generateSeo } from "@/lib/seo"

export const metadata: Metadata = generateSeo({
  title: "Kontak",
  description:
    "Hubungi tim AGENTIKA untuk koreksi konten, usulan tool, atau kerja sama: email, X, dan GitHub.",
  type: "website",
  canonical: "/kontak",
})

export default function KontakPage() {
  return (
    <section className="container py-8">
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Kontak
          </h1>
          <p className="mt-4 text-muted-foreground">
            Koreksi konten, usulan tool, dan ajakan kerja sama bisa dikirim
            lewat kanal di bawah ini. Saat melaporkan koreksi, sebutkan
            halaman dan bagian yang dimaksud supaya cepat ditindaklanjuti.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Email</h2>
          <p className="text-muted-foreground">
            <a
              href="mailto:halo@agentika.web.id"
              className="text-primary hover:underline"
            >
              halo@agentika.web.id
            </a>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Respons biasanya dalam 1–2 hari kerja (Senin–Jumat, di luar
            hari libur). Untuk permintaan koreksi atau penghapusan data
            pribadi, sebutkan halaman dan bagian yang dimaksud supaya
            bisa ditindaklanjuti lebih cepat.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Yang Bisa Anda Kirim</h2>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>
              <strong>Koreksi konten:</strong> URL halaman, bagian yang
              keliru, dan (bila ada) sumber yang mendukung.
            </li>
            <li>
              <strong>Usulan tool/materi:</strong> kasus penggunaan dan
              kendala yang ingin Anda bantu selesaikan.
            </li>
            <li>
              <strong>Kerja sama:</strong> jenis pekerjaan, lingkup, dan
              tenggat yang Anda butuhkan.
            </li>
            <li>
              <strong>Privacy/data:</strong> permintaan akses, koreksi, atau
              penghapusan data pribadi Anda.
            </li>
          </ul>
          <p className="mt-2 text-sm text-muted-foreground">
            Sebaiknya jangan kirim data pribadi yang tidak perlu (mis.
            nomor kartu, kata sandi, atau dokumen identitas). Untuk
            halaman yang memang membutuhkan dokumen, kami akan menyebutkan
            kanal dan alasan yang aman.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Media sosial dan kode</h2>
          <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
            <li>
              <a
                href="https://x.com/Agentika_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Twitter / X: @Agentika_ai
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Agentika-IDN/Agentika"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub: Agentika-IDN/Agentika
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
