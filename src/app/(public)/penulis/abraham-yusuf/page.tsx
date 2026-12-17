import type { Metadata } from "next"
import Link from "next/link"
import { generateSeo } from "@/lib/seo"
import { getAuthorProfile } from "@/lib/authors"
import { getPublishedBlogPosts } from "@/lib/blog"
import { JsonLdScript } from "@/components/seo/json-ld-data"

export const metadata: Metadata = generateSeo({
  title: "Abraham Yusuf — Penulis & Pengelola Agentika",
  description:
    "Profil Abraham Yusuf, pengembang web dan praktisi otomatisasi AI yang menulis dan memeriksa artikel Agentika tentang AI untuk UMKM Indonesia.",
  canonical: "/penulis/abraham-yusuf",
})

export default function PenulisPage() {
  const author = getAuthorProfile("Abraham Yusuf")
  const posts = getPublishedBlogPosts().filter(
    (post) => getAuthorProfile(post.author).name === author.name,
  )

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    url: author.url,
    sameAs: author.sameAs,
    worksFor: {
      "@type": "Organization",
      name: "Agentika",
      url: "https://www.agentika.web.id",
    },
  }

  return (
    <section className="container py-8">
      <article className="max-w-3xl space-y-8">
        <JsonLdScript json={personJsonLd} id="author-json-ld" />
        <header>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {author.name}
          </h1>
          <p className="mt-2 text-muted-foreground">{author.role}</p>
        </header>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Tentang penulis</h2>
          <p className="text-muted-foreground">{author.bio}</p>
          <p className="mt-3 text-muted-foreground">
            Setiap artikel yang terbit di Agentika melalui proses pemeriksaan
            yang dijelaskan di{" "}
            <Link
              href="/kebijakan-editorial"
              className="text-primary hover:underline"
            >
              Kebijakan Editorial
            </Link>
            : klaim angka harus punya sumber atau label estimasi, studi kasus
            diberi label metode (wawancara terverifikasi, uji mandiri, atau
            simulasi ilustratif), dan harga tool diperiksa ulang sebelum
            diterbitkan.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">Profil dan kontak</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            <li>
              <a
                href="https://github.com/abraham-yusuf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub — kode dan aktivitas pengembangan
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/abraham-yusuf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                LinkedIn — profil profesional
              </a>
            </li>
            <li>
              <a
                href="https://x.com/bram0511"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                X / Twitter — @bram0511
              </a>
            </li>
            <li>
              Koreksi konten dan kerja sama:{" "}
              <Link href="/kontak" className="text-primary hover:underline">
                halaman kontak
              </Link>{" "}
              (halo@agentika.web.id)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold">
            Artikel yang ditulis ({posts.length})
          </h2>
          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post.slug} className="flex flex-col gap-0.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-medium text-primary hover:underline"
                >
                  {post.title}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {(post.date ?? "").split("T")[0]}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </section>
  )
}
