import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { MDXRemote } from "next-mdx-remote/rsc"
import { components, mdxOptions } from "@/components/mdx"
import { getAllFilesMetadata, getFileBySlug } from "@/lib/mdx"

interface LearnPathPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getAllFilesMetadata("learn-paths")
    .filter((page) => page.published !== false && page.noindex !== true)
    .map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: LearnPathPageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getFileBySlug("learn-paths", slug)
  if (!page) return { title: "Learning Path Not Found" }
  return {
    title: page.frontMatter.title,
    description: page.frontMatter.description ?? page.frontMatter.excerpt,
    alternates: { canonical: `/learn-paths/${slug}` },
  }
}

export default async function LearnPathPage({ params }: LearnPathPageProps) {
  const { slug } = await params
  const page = getFileBySlug("learn-paths", slug)
  if (!page) notFound()

  const content = page.content.replace(/^\s*#\s+[^\n]+\r?\n+/, "")

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/learn-paths" className="text-sm text-muted-foreground hover:underline">
        ← Semua learning paths
      </Link>
      <div className="prose mt-4 max-w-none">
        <MDXRemote source={content} components={components} options={mdxOptions} />
      </div>
    </main>
  )
}
