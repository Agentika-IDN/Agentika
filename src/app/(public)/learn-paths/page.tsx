import Link from "next/link"
import type { Metadata } from "next"
import { getAllFilesMetadata } from "@/lib/mdx"

export const metadata: Metadata = {
  title: "Learning Paths — Urutan Belajar UMKM",
  description:
    "Belajar lewat urutan: operasional pesanan, keuangan kecil, pelatihan staf, konten & promosi, dan dasar AI.",
  alternates: { canonical: "/learn-paths" },
}

export default function LearnPathsIndex() {
  const paths = getAllFilesMetadata("learn-paths").filter(
    (page) => page.published !== false && page.noindex !== true,
  )

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">Learning Paths</h1>
      <p className="mt-3 text-muted-foreground">
        Jalur belajar berurutan dari konten yang sudah ada (pelajaran /learn dan artikel
        blog). Setiap jalur menyebut prasyarat, urutan, estimasi waktu, dan kriteria
        lulus. Artikel bisa dipakai lintas jalur (shared).
      </p>
      <ul className="mt-8 space-y-4">
        {paths.map((path) => (
          <li key={path.slug} className="rounded-lg border p-4">
            <h2 className="text-xl font-semibold">
              <Link href={`/learn-paths/${path.slug}`} className="hover:underline">
                {path.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{path.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Mulai dari{" "}
        <Link href="/learn-paths/05-dasar-ai-onboarding" className="underline">
          LP-5 Dasar AI
        </Link>{" "}
        atau lihat{" "}
        <Link href="/learn" className="underline">
          semua pelajaran
        </Link>
        .
      </p>
    </main>
  )
}
