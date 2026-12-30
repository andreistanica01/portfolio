"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BrandMark } from "@/components/brand-mark"
import { useLocaleDictionary } from "@/components/locale-provider"

export function SiteHeader() {
  const { navLinks, siteConfig } = useLocaleDictionary()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open])

  const links = [
    { href: "/#work", label: navLinks.work, active: pathname.startsWith("/project") },
    { href: "/shop", label: navLinks.shop, active: pathname.startsWith("/shop") },
    { href: "/blog", label: navLinks.blog, active: pathname.startsWith("/blog") },
    { href: "/#about", label: navLinks.about, active: false },
  ]
  const items = links.map((link) => (
    <Link key={link.href} href={link.href} aria-current={link.active ? "true" : undefined} onClick={() => setOpen(false)}>
      {link.label}
    </Link>
  ))

  return (
    <header className="s-header s-pad">
      <Link href="/" className="s-brand">
        <BrandMark />
        {siteConfig.name}
      </Link>
      <nav className="s-nav" aria-label="Main">{items}</nav>
      <Link href="/work-together" className="s-btn s-btn-sm s-header-cta">{navLinks.workTogether}</Link>
      <button type="button" className="s-btn s-btn-sm s-menu-button" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)}>
        {navLinks.menu}
      </button>
      <nav id="phone-menu" className="s-menu" aria-label="Phone menu" hidden={!open}>
        {items}
        <Link href="/work-together" onClick={() => setOpen(false)}>{navLinks.workTogether}</Link>
      </nav>
    </header>
  )
}
