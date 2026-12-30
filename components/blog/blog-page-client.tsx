"use client"

import { useState } from "react"
import { ArticleCard } from "@/components/blog/article-card"
import { useLocaleDictionary } from "@/components/locale-provider"
import { BLOG_ARTICLES, getFeaturedArticle, getLocalizedArticle } from "@/lib/blog-data"

export function BlogPageClient() {
  const { blogContent, locale } = useLocaleDictionary()
  const [category, setCategory] = useState("all")
  const featuredRaw = getFeaturedArticle()
  const featured = featuredRaw ? getLocalizedArticle(featuredRaw, locale) : undefined
  const categories = Object.entries(blogContent.categories) as [string, string][]
  const articles = BLOG_ARTICLES
    .map((article) => getLocalizedArticle(article, locale))
    .filter((article) => (category === "all" ? article.slug !== featured?.slug : article.category === category))

  return (
    <main className="s-pad">
      <div className="s-page-head">
        <h1>{blogContent.hero.title}</h1>
        <p>{blogContent.hero.subtitle}</p>
      </div>

      <div className="s-filters" role="group" aria-label={blogContent.categories.all}>
        {categories.map(([key, label]) => (
          <button key={key} type="button" className="s-pill" aria-pressed={category === key} onClick={() => setCategory(key)}>
            {label}
          </button>
        ))}
      </div>

      <div className="s-grid">
        {category === "all" && featured && <ArticleCard article={featured} featured />}
        {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>

      {articles.length === 0 && (
        <p className="s-muted s-empty">
          {locale === "ro" ? "Nu exista articole in aceasta categorie momentan." : "No articles in this category yet."}
        </p>
      )}
    </main>
  )
}
