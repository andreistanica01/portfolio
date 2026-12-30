"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArticleCard } from "@/components/blog/article-card"
import { useLocaleDictionary } from "@/components/locale-provider"
import { ProjectTile } from "@/components/project/project-tile"
import { FuzzifyFeature, ToolTile } from "@/components/shop/tool-tiles"
import { BLOG_ARTICLES, getLocalizedArticle } from "@/lib/blog-data"
import { PROJECTS, getLocalizedProject } from "@/lib/projects"
import { LINEPLATE_IMAGE } from "@/lib/shop/lineplate"
import { SHOP_TILES } from "@/lib/shop/tiles"

// The first two share a row (wide + narrow), the next three share the second row.
const FEATURED_PROJECTS = [
  "warm-stone-modern-villa",
  "tropical-green-marble-villa",
  "creative-studio-office-interior",
  "contemporary-neighborhood-cafe",
  "dark-marble-modern-villa",
]
const HOME_TOOLS = ["lineplate", "ocean-drive", "reel-director"]

export function HomePageClient() {
  const { heroContent, homeContent, servicesSection, aboutSection, locale } = useLocaleDictionary()
  const [showAll, setShowAll] = useState(false)

  const projects = PROJECTS.map((project) => getLocalizedProject(project, locale))
  const featured = FEATURED_PROJECTS.flatMap((slug) => projects.filter((project) => project.slug === slug))
  const others = projects.filter((project) => !FEATURED_PROJECTS.includes(project.slug))
  const tool = (id: string) => SHOP_TILES.find((tile) => tile.id === id)!
  const articles = BLOG_ARTICLES.slice(0, 3).map((article) => getLocalizedArticle(article, locale))
  const skills = Object.values(aboutSection.skills).flatMap((group) => group.items)

  return (
    <main>
      <section className="s-pad">
        <h1 className="s-hero-title">{heroContent.title}</h1>
        <div className="s-grid">
          <Link href="#work" className="s-tile s-zoom s-hero-studio s-span-4">
            <Image src={heroContent.studio.image} alt={heroContent.studio.imageAlt} fill priority sizes="(max-width: 820px) 100vw, 66vw" />
            <span className="s-hero-copy">
              <span>
                <strong>{heroContent.studio.title}</strong>
                <span>{heroContent.studio.text}</span>
              </span>
              <span className="s-btn s-btn-white">{heroContent.studio.button}</span>
            </span>
          </Link>
          <Link href="/shop" className="s-tile s-zoom s-hero-tools s-span-2">
            <span className="s-tool-image">
              <Image src={LINEPLATE_IMAGE} alt="Lineplate add-on cover: a bakery model drawn as line art" width={1920} height={1080} priority sizes="(max-width: 820px) 100vw, 33vw" />
            </span>
            <span className="s-hero-tools-copy">
              <strong>{heroContent.tools.title}</strong>
              <span>{heroContent.tools.text}</span>
              <span className="s-btn">{heroContent.tools.button}</span>
            </span>
          </Link>
        </div>
      </section>

      <section id="work" className="s-pad s-section">
        <h2 className="s-h2">{homeContent.work}</h2>
        <div className="s-grid s-grid-work">
          {featured.map((project, index) => (
            <ProjectTile key={project.id} project={project} span={index === 0 ? 4 : 2} tall={index < 2} />
          ))}
        </div>
        {/* The links stay in the page for search engines; the button only reveals them. */}
        <div id="more-projects" className="s-grid s-grid-work s-grid-more" hidden={!showAll}>
          {others.map((project) => <ProjectTile key={project.id} project={project} span={2} />)}
        </div>
        {!showAll && (
          <button type="button" className="s-btn s-btn-line s-show-all" aria-controls="more-projects" aria-expanded={showAll} onClick={() => setShowAll(true)}>
            {homeContent.showAll.replace("{count}", String(projects.length))}
          </button>
        )}
      </section>

      <section id="services" className="s-pad s-section">
        <h2 className="s-h2">{servicesSection.title}</h2>
        <div className="s-tile s-services">
          {servicesSection.items.map((service) => (
            <div key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="s-pad s-section">
        <div className="s-section-head">
          <h2 className="s-h2">{homeContent.tools}</h2>
          <Link href="/shop" className="s-link">{homeContent.allTools.replace("{count}", String(SHOP_TILES.length))}</Link>
        </div>
        <div className="s-stack">
          <FuzzifyFeature tile={tool("fuzzify")} />
          <div className="s-grid">{HOME_TOOLS.map((id) => <ToolTile key={id} tile={tool(id)} />)}</div>
        </div>
      </section>

      <section id="about" className="s-pad s-section">
        <div className="s-tile s-about">
          <h2 className="s-h2">{aboutSection.title}</h2>
          <div>
            <p>{aboutSection.bio}</p>
            <p className="s-muted">{skills.join(", ")}</p>
          </div>
        </div>
      </section>

      <section id="journal" className="s-pad s-section">
        <div className="s-section-head">
          <h2 className="s-h2">{homeContent.journal}</h2>
          <Link href="/blog" className="s-link">{homeContent.allArticles}</Link>
        </div>
        <div className="s-grid">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </section>
    </main>
  )
}
