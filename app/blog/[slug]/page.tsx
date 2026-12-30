import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { NoiseOverlay } from "@/components/noise-overlay"
import { FAQBlock } from "@/components/blog/faq-block"
import { ArticleCard } from "@/components/blog/article-card"
import { SiteNavbar } from "@/components/site-navbar"
import { Button } from "@/components/ui/button"
import {
  BLOG_ARTICLES,
  getArticleMetadata,
  getArticleBySlug,
  getLocalizedArticle,
} from "@/lib/blog-data"
import { getRequestLocale } from "@/lib/i18n"
import { getDictionary } from "@/lib/locale-dictionary"
import {
  getAbsoluteUrl,
  getBlogArticleJsonLd,
  getBreadcrumbJsonLd,
  getOpenGraphLocale,
  getRelatedProducts,
  serializeJsonLd,
} from "@/lib/seo"
import type { Metadata } from "next"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const locale = await getRequestLocale()
  const article = getArticleBySlug(slug)

  if (!article) {
    return {
      title:
        locale === "ro"
          ? "Articol Negasit | Bevel Graphics"
          : "Article Not Found | Bevel Graphics",
    }
  }

  const localizedArticle = getLocalizedArticle(article, locale)
  const metadata = getArticleMetadata(article, locale)

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: localizedArticle.keywords,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      locale: getOpenGraphLocale(locale),
      title: metadata.title,
      description: metadata.description,
      url: getAbsoluteUrl(`/blog/${article.slug}`),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [getAbsoluteUrl("/#about")],
      images: [
        {
          url: getAbsoluteUrl(article.image),
          alt: localizedArticle.imageAlt ?? localizedArticle.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
      images: [getAbsoluteUrl(article.image)],
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const locale = await getRequestLocale()
  const { blogContent, siteConfig } = getDictionary(locale)
  const articleRaw = getArticleBySlug(slug)

  if (!articleRaw) {
    notFound()
  }
  const article = getLocalizedArticle(articleRaw, locale)
  const formatDate = (date: string) => new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(date))

  // Get related articles (same category, excluding current)
  const relatedArticles = BLOG_ARTICLES
    .filter((a) => a.category === articleRaw.category && a.slug !== articleRaw.slug)
    .map((related) => getLocalizedArticle(related, locale))
    .slice(0, 2)
  const articleJsonLd = getBlogArticleJsonLd(articleRaw, locale)
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: locale === "ro" ? "Acasa" : "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: `/blog/${articleRaw.slug}` },
  ])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NoiseOverlay />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <SiteNavbar activePage="blog" />

      {/* Article Header */}
      <main>
      <article>
        <header className="pt-32 md:pt-40 pb-8 md:pb-12 px-4 md:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              {locale === "ro" ? "Inapoi la toate articolele" : "Back to all articles"}
            </Link>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="uppercase tracking-wider">
                {blogContent.categories[article.category]}
              </span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span>
                {article.readTime} {blogContent.readTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              {article.title}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <Link href="/#about" className="underline underline-offset-4">By {siteConfig.name}</Link>
              <span>Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></span>
              {article.updatedAt && <span>Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>}
            </p>
          </div>
        </header>

        {/* Featured Image */}
        <div className="px-4 md:px-6 lg:px-12 pb-12">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video overflow-hidden border border-border">
              <Image
                src={article.image}
                alt={article.imageAlt ?? article.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="px-4 md:px-6 lg:px-12 pb-16">
          <div className="max-w-3xl mx-auto">
            {article.content.map((section, index) => {
              switch (section.type) {
                case "paragraph":
                  return (
                    <p key={index} className="text-base md:text-lg leading-relaxed text-muted-foreground mb-6">
                      {section.content}
                    </p>
                  )
                case "heading":
                  return (
                    <h2 key={index} className="text-xl md:text-2xl font-bold mt-10 mb-4">
                      {section.content}
                    </h2>
                  )
                case "list":
                  return (
                    <ul key={index} className="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
                      {section.items?.map((item, i) => (
                        <li key={i} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  )
                case "quote":
                  return (
                    <blockquote key={index} className="border-l-2 border-foreground pl-6 my-8 italic text-lg text-muted-foreground">
                      {section.content}
                    </blockquote>
                  )
                case "faq":
                  return section.faqs ? <FAQBlock key={index} faqs={section.faqs} /> : null
                case "image":
                  return section.src ? (
                    <figure key={index} className="my-8 space-y-3">
                      <div className="relative aspect-video overflow-hidden border border-border bg-muted/20">
                        <Image
                          src={section.src}
                          alt={section.alt ?? article.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 768px"
                          className="object-cover"
                        />
                      </div>
                      {section.caption ? (
                        <figcaption className="text-sm text-muted-foreground leading-relaxed">
                          {section.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ) : null
                case "gallery":
                  return <div key={index} className="grid grid-cols-2 sm:grid-cols-3 gap-5 my-8">
                    {section.images?.map((item) => <figure key={item.src} className="min-w-0">
                      <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.caption} at full size`}>
                        <Image src={item.src} alt={item.alt} width={1024} height={1024} sizes="(max-width: 640px) 50vw, 256px" className="w-full aspect-square object-cover rounded-sm" />
                      </a>
                      <figcaption className="mt-2 text-sm text-muted-foreground">{item.caption}</figcaption>
                    </figure>)}
                  </div>
                case "table":
                  return section.rows ? (
                    <div key={index} className="my-8 overflow-x-auto" role="region" aria-label={section.caption} tabIndex={0}>
                      <table className="w-full border-collapse text-left text-sm md:text-base">
                        <caption className="sr-only">{section.caption}</caption>
                        <thead>
                          <tr className="border-b border-foreground">
                            {section.rows[0].map((cell, i) => cell
                              ? <th key={i} scope="col" className="py-3 pr-4 font-bold">{cell}</th>
                              : <td key={i} />)}
                          </tr>
                        </thead>
                        <tbody>
                          {section.rows.slice(1).map(([label, ...cells]) => (
                            <tr key={label} className="border-b border-border align-top">
                              <th scope="row" className="w-1/5 py-3 pr-4 font-medium">{label}</th>
                              {cells.map((cell, i) => <td key={i} className="py-3 pr-4 text-muted-foreground">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null
                case "links":
                  return section.links?.length ? (
                    <div key={index} className="mb-8">
                      <ul className="space-y-3">
                        {section.links.map((linkItem, i) => {
                          const linkClassName =
                            "text-base md:text-lg text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
                          const isExternal = /^https?:\/\//.test(linkItem.url)

                          return (
                            <li key={i}>
                              {isExternal ? (
                                <a
                                  href={linkItem.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={linkClassName}
                                >
                                  {linkItem.label}
                                </a>
                              ) : (
                                <Link href={linkItem.url} className={linkClassName}>
                                  {linkItem.label}
                                </Link>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ) : null
                default:
                  return null
              }
            })}
            {getRelatedProducts(article).map((product) => <aside key={product.id} className="mt-10 border-t border-border pt-6 space-y-3" aria-label={`${product.name} product information`}>
              <h2 className="text-xl font-bold">{product.name} by Bevel Graphics</h2>
              <p className="text-muted-foreground">{product.blurb}</p>
              <Link href={product.path} className="inline-block underline underline-offset-4">{product.cta}</Link>
            </aside>)}
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 lg:px-12 bg-muted/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {blogContent.cta.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {blogContent.cta.description}
          </p>
          <div className="pt-4">
            <Link href="/work-together">
              <Button size="lg" className="px-8">
                {blogContent.cta.button}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 px-4 md:px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              {locale === "ro" ? "Articole Similare" : "Related Articles"}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
              ))}
            </div>
          </div>
        </section>
      )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 md:py-8 px-4 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-muted-foreground">
            {siteConfig.copyright}
          </p>
          <div className="flex items-center gap-6 md:gap-8">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.social.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ArtStation
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
