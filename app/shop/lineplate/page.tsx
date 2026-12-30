import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { LINEPLATE_EDITION, formatPrice } from "@/lib/shop/catalog"
import { LINEPLATE_BLOG_PATH, LINEPLATE_DESCRIPTION, LINEPLATE_FAQS, LINEPLATE_FEATURES, LINEPLATE_IMAGE, LINEPLATE_IMAGE_ROOT, LINEPLATE_PATH, LINEPLATE_STEPS, LINEPLATE_STORE, LINEPLATE_UPDATED_AT, LINEPLATE_VERSION } from "@/lib/shop/lineplate"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "./lineplate.css"

export const dynamic = "force-dynamic"

const title = "Lineplate: 3D to Line Art Addon for Blender"
const description = `Turn Blender models into clean technical line art for manuals and product docs: automatic bevel lines, batch camera export, transparent PNGs. ${formatPrice(LINEPLATE_EDITION.price)}.`
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  keywords: ["Lineplate", "Blender line art addon", "Blender technical illustration", "3D to line art", "assembly manual illustrations", "Blender Freestyle outline render", "transparent PNG line art", "Bevel Graphics"],
  alternates: { canonical: LINEPLATE_PATH },
  openGraph: { title, description, type: "website", url: LINEPLATE_PATH, locale: "en_US", images: [{ url: LINEPLATE_IMAGE, width: 1920, height: 1080, alt: "Lineplate: 3D to line art Blender addon by Bevel Graphics" }] },
  twitter: { card: "summary_large_image", title, description, images: [LINEPLATE_IMAGE] },
}

export default function LineplatePage() {
  const availability = checkoutAvailability()
  const url = getAbsoluteUrl(LINEPLATE_PATH)
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: LINEPLATE_DESCRIPTION, inLanguage: "en", datePublished: LINEPLATE_UPDATED_AT, dateModified: LINEPLATE_UPDATED_AT, isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORGANIZATION_ID }, mainEntity: { "@id": `${url}#software` } },
    { "@type": "SoftwareApplication", "@id": `${url}#software`, name: "Lineplate", url, description: LINEPLATE_DESCRIPTION, applicationCategory: "DesignApplication", operatingSystem: "Windows, macOS, Linux", softwareVersion: LINEPLATE_VERSION, softwareRequirements: "Blender 5.1 or newer with Cycles and Freestyle. Output: PNG.", featureList: [...LINEPLATE_FEATURES], creator: { "@id": ORGANIZATION_ID }, publisher: { "@id": ORGANIZATION_ID }, image: getAbsoluteUrl(LINEPLATE_IMAGE), sameAs: [LINEPLATE_STORE], license: "https://www.gnu.org/licenses/gpl-3.0.html", mainEntityOfPage: { "@id": `${url}#webpage` },
      ...(availability.lineplate && availability.environment === "live" ? { offers: { "@type": "Offer", price: LINEPLATE_EDITION.price, priceCurrency: LINEPLATE_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "HowTo", "@id": `${url}#howto`, name: "Make a technical line illustration in Blender with Lineplate", step: LINEPLATE_STEPS.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })) },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: LINEPLATE_FAQS.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Lineplate", path: LINEPLATE_PATH }]),
  ] }
  return <div className="store-page lp-page">
    <a className="rd-skip" href="#main">Skip to content</a>
    <ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="store-container lp-intro">
        <div>
          <p className="store-kicker">Bevel Graphics / Technical illustration for Blender</p>
          <h1>Line<span>plate.</span></h1>
          <p className="store-intro">3D models in. Manual-ready line art out.</p>
          <p>{LINEPLATE_DESCRIPTION}</p>
          <div className="aura-actions"><a className="aura-button" href="#buy">Get Lineplate / {formatPrice(LINEPLATE_EDITION.price)} <ArrowUpRight size={18} /></a><a className="aura-link" href="#how-it-works">See the workflow <ArrowRight size={16} /></a></div>
          <p className="aura-store-note">Version {LINEPLATE_VERSION} / Blender 5.1+ / Cycles + Freestyle / PNG output</p>
        </div>
      </header>
      <div className="store-container">
        <Image className="lp-cover" src={LINEPLATE_IMAGE} alt="Lineplate turns a Blender bakery scene into a clean black-and-white line illustration" width={1920} height={1080} priority sizes="(max-width: 1320px) 100vw, 1280px" />
        <div className="aura-facts" aria-label="Lineplate at a glance"><span><strong>4</strong> bevel modes</span><span><strong>3</strong> backgrounds</span><span><strong>1</strong> click for every camera</span><span><strong>0</strong> changes to your scene</span></div>
        <section className="aura-section">
          <p className="store-kicker">01 / Automatic linework</p>
          <h2>Let the geometry explain the construction.</h2>
          <p>Lineplate traces contours, creases, bevels and rounded details straight from your mesh, and draws them in one consistent illustration style. Materials and lighting do not matter: a textured product and a grey clay model come out looking like the same manual.</p>
          <div className="aura-features">
            <article><h3>Bevels, your way</h3><p>Draw each rounded edge as one center line, show both bevel edges, render bevel modifiers sharp, or switch bevel lines off.</p></article>
            <article><h3>Mark Line</h3><p>Automatic detection missed an edge on a sculpted or low-poly part? Select it in Edit Mode and click Mark Line. It works through Subdivision.</p></article>
            <article><h3>Non-destructive</h3><p>Every render uses a temporary copy. Your objects, modifiers, materials and cameras stay exactly as they were.</p></article>
          </div>
        </section>
        <figure className="aura-visual"><Image src={`${LINEPLATE_IMAGE_ROOT}automatic-linework-2026-12.webp`} alt="Lineplate outlines, creases and bevels on a kitchen scene, with the same furniture set drawn with bevels as a center line, both edges and off" width={1920} height={960} sizes="(max-width: 1320px) 100vw, 1280px" /><figcaption>Lines traced from geometry, and the Bevels setting on one scene. Sharp edges needs a live Bevel modifier; bevels already applied to the mesh render like Center line.</figcaption></figure>
        <section className="aura-section">
          <p className="store-kicker">02 / Line width & color</p>
          <h2>Your lines. Your style.</h2>
          <p>Contour sets the line width in final output pixels, so what you choose is what lands on the page. Keep the classic black-on-white look or pick a line color that matches your manual, slides or brand.</p>
          <Image className="aura-feature-image" src={`${LINEPLATE_IMAGE_ROOT}line-style-2026-12.webp`} alt="Lineplate output with a fine 1.5 pixel contour, a bold 4.5 pixel contour and a custom blue line color" width={1920} height={960} sizes="(max-width: 1320px) 100vw, 1280px" />
        </section>
        <section className="aura-section">
          <p className="store-kicker">03 / Camera batch export</p>
          <h2>One model. Every view.</h2>
          <p>Place cameras for the front, side and detail views, then export them all in one batch with the same objects and line settings. Each batch writes uniquely named PNGs plus a JSON manifest. Prefer not to set up a camera? Auto isometric frames an orthographic view for you.</p>
          <Image className="aura-feature-image" src={`${LINEPLATE_IMAGE_ROOT}camera-batch-2026-12.webp`} alt="Lineplate batch export rendering a wide and a close-up camera of the same bakery scene" width={1920} height={960} sizes="(max-width: 1320px) 100vw, 1280px" />
        </section>
        <section className="aura-section">
          <p className="store-kicker">04 / Ready for your layout</p>
          <h2>White page, transparent, or lines only.</h2>
          <p>Export on a clean white page, on a transparent background with opaque white objects, or as lines alone so your own color or texture shows through. Size the image in pixels, or in millimeters at your print DPI: 100 mm at 300 DPI is about 1,181 px.</p>
          <Image className="aura-feature-image" src={`${LINEPLATE_IMAGE_ROOT}backgrounds-2026-12.webp`} alt="Lineplate white, transparent background and lines-only PNG outputs side by side" width={1920} height={960} sizes="(max-width: 1320px) 100vw, 1280px" />
        </section>
        <section className="aura-section" id="how-it-works">
          <p className="store-kicker">The workflow</p>
          <h2>From a prepared model to a PNG.</h2>
          <ol className="obs-steps">{LINEPLATE_STEPS.map((step) => <li key={step}>{step}</li>)}</ol>
          <p>Good for assembly manuals, furniture instructions, product sheets, component guides and top-down wall plans from an orthographic camera.</p>
          <Link className="aura-link" href={LINEPLATE_BLOG_PATH}>Read the Lineplate workflow guide <ArrowRight size={16} /></Link>
        </section>
        <section className="aura-section aura-faq" id="faq">
          <h2>Before you illustrate.</h2>
          <p>Lineplate produces raster PNGs, not vectors. Detection reads geometry, so printed labels and bump-map details will not become lines. Complex scenes can take a few minutes even in Quick Preview; very large jobs run in an isolated process to protect your Blender session.</p>
          {LINEPLATE_FAQS.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </section>
      </div>
      <section className="aura-buy" id="buy"><div className="store-container">
        <p className="store-kicker">Lineplate {LINEPLATE_VERSION} by Bevel Graphics</p>
        <h2>Make the drawing. Keep the model.</h2>
        <p>Includes the Lineplate extension ZIP and the HTML user guide. Pay with PayPal for a direct download, or buy through Superhive.</p>
        <ProductCheckout edition="lineplate" available={availability.lineplate} environment={availability.environment} />
        <p className="aura-store-note">Requires Blender 5.1 or newer with Cycles and Freestyle. GNU GPL licensed.</p>
        <Link className="aura-link" href="/shop">Explore all Bevel Graphics addons <ArrowRight size={16} /></Link>
      </div></section>
    </main>
    <ShopFooter />
  </div>
}
