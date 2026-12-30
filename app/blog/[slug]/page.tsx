import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { FAQBlock } from "@/components/blog/faq-block"
import { ArticleCard } from "@/components/blog/article-card"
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
    .slice(0, 3)
  const articleJsonLd = getBlogArticleJsonLd(articleRaw, locale)
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: locale === "ro" ? "Acasa" : "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: `/blog/${articleRaw.slug}` },
  ])

  return (
    <main className="s-pad">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <article>
        <header className="s-project-head s-article-head">
          <Link href="/blog" className="s-link s-back">
            <ArrowLeft size={18} aria-hidden="true" />
            {locale === "ro" ? "Toate articolele" : "All articles"}
          </Link>
          <h1>{article.title}</h1>
          <p className="s-article-lede">{article.excerpt}</p>
          <p className="s-muted">
            <Link href="/#about" className="s-link">By {siteConfig.name}</Link>
            <span>Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></span>
            {article.updatedAt && <span>Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></span>}
            <span>{blogContent.categories[article.category]}, {article.readTime} {blogContent.readTime}</span>
          </p>
        </header>

        <div className="s-tile s-article-cover">
          <Image src={article.image} alt={article.imageAlt ?? article.title} width={1920} height={1080} priority sizes="100vw" />
        </div>

        <div className="s-tile s-article-body">
          <div className="max-w-3xl mx-auto">
            {article.content.map((section, index) => {
              switch (section.type) {
                case "paragraph":
                  return (
                    <p key={index} className="text-base md:text-lg leading-relaxed mb-6">
                      {section.content}
                    </p>
                  )
                case "heading":
                  return (
                    <h2 key={index} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-balance mt-12 mb-4">
                      {section.content}
                    </h2>
                  )
                case "list":
                  return (
                    <ul key={index} className="list-disc pl-5 space-y-2 mb-6 md:text-lg">
                      {section.items?.map((item, i) => (
                        <li key={i} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  )
                case "quote":
                  return (
                    <blockquote key={index} className="my-10 rounded-2xl bg-background p-6 text-xl font-medium">
                      {section.content}
                    </blockquote>
                  )
                case "faq":
                  return section.faqs ? <FAQBlock key={index} faqs={section.faqs} /> : null
                case "image":
                  return section.src ? (
                    <figure key={index} className="my-8 space-y-3">
                      <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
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
                        <Image src={item.src} alt={item.alt} width={1024} height={1024} sizes="(max-width: 640px) 50vw, 256px" className="w-full aspect-square object-cover rounded-xl" />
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
                              {cells.map((cell, i) => <td key={i} className="py-3 pr-4">{cell}</td>)}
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
                            "text-base md:text-lg text-foreground underline underline-offset-4 hover:text-ring transition-colors"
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
            {getRelatedProducts(article).map((product) => <aside key={product.id} className="mt-10 rounded-2xl bg-background p-6 space-y-3" aria-label={`${product.name} product information`}>
              <h2 className="font-display text-2xl font-bold">{product.name} by Bevel Graphics</h2>
              <p className="text-muted-foreground">{product.blurb}</p>
              <Link href={product.path} className="inline-block underline underline-offset-4">{product.cta}</Link>
            </aside>)}
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section className="s-section">
          <h2 className="s-h2">{locale === "ro" ? "Articole similare" : "Related articles"}</h2>
          <div className="s-grid">
            {relatedArticles.map((related) => <ArticleCard key={related.slug} article={related} />)}
          </div>
        </section>
      )}
    </main>
  )
}
