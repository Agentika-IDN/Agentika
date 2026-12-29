import type { MetadataRoute } from "next"
import { getAllFilesMetadata } from "@/lib/mdx"
import { getPublishedBlogPosts } from "@/lib/blog"
import { aiTools, isToolContentFilled } from "@/lib/ai-tools"
import { env } from "@/lib/env"

const baseUrl = env.NEXT_PUBLIC_APP_URL ?? "https://www.agentika.web.id"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = getPublishedBlogPosts()
  // Halaman learn dengan frontmatter `noindex: true` (stub yang belum
  // dikembangkan) tidak ikut dipromosikan ke mesin pencari.
  const learnPages = getAllFilesMetadata("learn").filter((page) => page.noindex !== true)

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1 },
    { path: "/blog", priority: 0.9 },
    { path: "/learn", priority: 0.9 },
    { path: "/learn-paths", priority: 0.85 },
    { path: "/ai-tools", priority: 0.8 },
    { path: "/faq", priority: 0.8 },
    { path: "/tentang", priority: 0.6 },
    { path: "/penulis/abraham-yusuf", priority: 0.5 },
    { path: "/kontak", priority: 0.6 },
    { path: "/kebijakan-editorial", priority: 0.55 },
    { path: "/privasi", priority: 0.55 },
    { path: "/disclaimer", priority: 0.55 },
    { path: "/syarat-ketentuan", priority: 0.55 },
  ].map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date ?? new Date().toISOString()),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  const learnRoutes: MetadataRoute.Sitemap = learnPages.map((page) => ({
    url: `${baseUrl}/learn/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }))

  const learnPathPages = getAllFilesMetadata("learn-paths").filter(
    (page) => page.published !== false && page.noindex !== true,
  )
  const learnPathRoutes: MetadataRoute.Sitemap = learnPathPages.map((page) => ({
    url: `${baseUrl}/learn-paths/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  const toolRoutes: MetadataRoute.Sitemap = aiTools
    .filter(isToolContentFilled)
    .map((tool) => ({
      url: `${baseUrl}/ai-tools/${tool.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))

  return [
    ...staticRoutes,
    ...blogRoutes,
    ...learnRoutes,
    ...learnPathRoutes,
    ...toolRoutes,
  ]
}

export const dynamic = "force-static"
