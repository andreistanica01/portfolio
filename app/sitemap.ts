import type { MetadataRoute } from "next"
import { BLOG_ARTICLES } from "@/lib/blog-data"
import { SITE_CONFIG } from "@/lib/content"
import { PROJECTS } from "@/lib/projects"
import { REEL_CONTENT_UPDATED_AT, REEL_DIRECTOR_PATH, REEL_IMAGE } from "@/lib/shop/catalog"
import { AURA_PATH, AURA_UPDATED_AT, AURA_IMAGE_ROOT } from "@/lib/shop/product-aura"
import { LINEPLATE_IMAGE, LINEPLATE_PATH, LINEPLATE_UPDATED_AT } from "@/lib/shop/lineplate"
import { FUZZIFY_IMAGE, FUZZIFY_PATH, FUZZIFY_UPDATED_AT } from "@/lib/shop/fuzzify"
import { NEON_IMAGE, NEON_PATH, NEON_UPDATED_AT } from "@/lib/shop/neon-garage"
import { OCEAN_IMAGE, OCEAN_PATH, OCEAN_UPDATED_AT } from "@/lib/shop/ocean-drive"

// Last real change to the homepage, quote page and project pages. Update it only when those pages change.
const PAGES_UPDATED_AT = new Date("2026-12-30")

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_CONFIG.siteUrl}${FUZZIFY_PATH}`, lastModified: new Date(FUZZIFY_UPDATED_AT), images: [`${SITE_CONFIG.siteUrl}${FUZZIFY_IMAGE}`], changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_CONFIG.siteUrl}${OCEAN_PATH}`, lastModified: new Date(OCEAN_UPDATED_AT), images: [`${SITE_CONFIG.siteUrl}${OCEAN_IMAGE}`], changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_CONFIG.siteUrl}${NEON_PATH}`, lastModified: new Date(NEON_UPDATED_AT), images: [`${SITE_CONFIG.siteUrl}${NEON_IMAGE}`], changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_CONFIG.siteUrl}${LINEPLATE_PATH}`, lastModified: new Date(LINEPLATE_UPDATED_AT), images: [`${SITE_CONFIG.siteUrl}${LINEPLATE_IMAGE}`], changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_CONFIG.siteUrl}/shop/blender-to-obs`, lastModified: new Date("2026-12-09"), images: [`${SITE_CONFIG.siteUrl}/images/blender-to-obs/cover.webp`], changeFrequency: "monthly", priority: 0.95 },
    {
      url: `${SITE_CONFIG.siteUrl}/shop`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.siteUrl}${AURA_PATH}`,
      lastModified: new Date(AURA_UPDATED_AT),
      images: [`${SITE_CONFIG.siteUrl}${AURA_IMAGE_ROOT}product-aura.webp`],
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.siteUrl}${REEL_DIRECTOR_PATH}`,
      lastModified: new Date(REEL_CONTENT_UPDATED_AT),
      images: [`${SITE_CONFIG.siteUrl}${REEL_IMAGE}`],
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: PAGES_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/blog`,
      lastModified: new Date(BLOG_ARTICLES.map((article) => article.updatedAt ?? article.publishedAt).sort().at(-1)!),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/work-together`,
      lastModified: PAGES_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.siteUrl}/project/${project.slug}`,
    lastModified: PAGES_UPDATED_AT,
    images: project.images.filter((item) => item.type === "image").map((item) => new URL(item.image, SITE_CONFIG.siteUrl).toString()),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.siteUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
    images: [new URL(article.image, SITE_CONFIG.siteUrl).toString()],
    changeFrequency: "monthly",
    priority: article.featured ? 0.85 : 0.75,
  }))

  return [...staticRoutes, ...projectRoutes, ...blogRoutes]
}
