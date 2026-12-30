"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocaleDictionary } from "@/components/locale-provider"

export function SiteFooter() {
  const { contactSection, siteConfig, navLinks } = useLocaleDictionary()
  const pathname = usePathname()
  // Product pages end with their own purchase section, and the quote page is the contact page.
  const showContact = pathname !== "/work-together" && !pathname.startsWith("/shop/")

  return (
    <footer className="s-pad s-footer-wrap" id="contact">
      <div className="s-tile s-footer">
        {showContact && (
          <div className="s-contact">
            <h2>{contactSection.title}</h2>
            <div>
              <p>{contactSection.subtitle}</p>
              <Link href="/work-together" className="s-btn s-btn-yellow">{contactSection.cta}</Link>
            </div>
          </div>
        )}
        <div className="s-footer-row">
          <span>{siteConfig.name}, {siteConfig.copyright}</span>
          <nav aria-label="Footer">
            <Link href="/shop">{navLinks.shop}</Link>
            <Link href="/blog">{navLinks.blog}</Link>
            <Link href="/shop/terms">{siteConfig.termsLabel}</Link>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.supportLabel}</a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={siteConfig.social.behance} target="_blank" rel="noopener noreferrer">ArtStation</a>
            <a href={siteConfig.social.superhive} target="_blank" rel="noopener noreferrer">Superhive</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
