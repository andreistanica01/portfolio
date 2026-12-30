"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocaleDictionary } from "@/components/locale-provider"
import type { BlogArticle } from "@/lib/blog-data"

interface ArticleCardProps {
  article: BlogArticle
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const { blogContent } = useLocaleDictionary()
  const Title = featured ? "h2" : "h3"

  return (
    <Link href={`/blog/${article.slug}`} className={`s-tile s-zoom s-article ${featured ? "s-article-featured s-span-6" : "s-span-2"}`}>
      <span className="s-tool-image">
        <Image src={article.image} alt={article.imageAlt ?? article.title} width={1920} height={1080} priority={featured} sizes={featured ? "(max-width: 820px) 100vw, 60vw" : "(max-width: 820px) 100vw, 33vw"} />
      </span>
      <span className="s-article-copy">
        <Title>{article.title}</Title>
        {featured && <span className="s-article-excerpt">{article.excerpt}</span>}
        <span className="s-muted">
          {blogContent.categories[article.category]}, {article.readTime} {blogContent.readTime}
        </span>
      </span>
    </Link>
  )
}
