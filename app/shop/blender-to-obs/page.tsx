import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Check, Minus } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { OBS_PATH, OBS_BLOG_PATH, OBS_IMAGE, OBS_DESCRIPTION, OBS_FAQS, OBS_STEPS, OBS_STORE, OBS_DOCS } from "@/lib/shop/blender-to-obs"
import { OBS_EDITION, formatPrice } from "@/lib/shop/catalog"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "./obs.css"

export const dynamic = "force-dynamic"

const title = "Blender to OBS: Clean Viewport Capture Addon"
const STREAM_GUIDE = "/blog/stream-blender-live-on-twitch-and-youtube-with-obs"

export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description: OBS_DESCRIPTION,
  alternates: { canonical: OBS_PATH },
  openGraph: { title, description: OBS_DESCRIPTION, url: OBS_PATH, type: "website", images: [{ url: OBS_IMAGE, width: 2000, height: 1000, alt: "Blender to OBS clean viewport capture" }] },
  twitter: { card: "summary_large_image", title, description: OBS_DESCRIPTION, images: [OBS_IMAGE] },
}

// What the creator keeps in Blender versus what the audience receives in OBS.
const VIEWS: [string, string, string][] = [
  ["Gizmos, selection and measurements", "Stay on while you work", "Shown only if you tick them in Show in OBS"],
  ["Toolbars, header and sidebar", "Exactly where you left them", "Left out, or included when they explain a step"],
  ["Shader Editor, Timeline, Outliner", "Part of your workspace layout", "Separate sources you can place anywhere in the scene"],
  ["Shortcuts you press", "Nothing extra on screen", "Optional screencast keys"],
  ["Resolution, FPS and recording", "No change", "Set in OBS, which records or streams as usual"],
]

const PLATFORMS: { feature: string; windows: boolean | string; mac: boolean | string }[] = [
  { feature: "Working viewport in OBS", windows: "Vulkan path", mac: "Slower Metal/browser path" },
  { feature: "Output-only visibility controls", windows: true, mac: true },
  { feature: "Separate editor sources", windows: true, mac: false },
  { feature: "Native interface and menu capture", windows: true, mac: false },
  { feature: "Screencast keys", windows: true, mac: false },
  { feature: "Wireframe and Quad View", windows: true, mac: false },
  { feature: "Blender versions", windows: "4.5 and 5.0-5.3 families", mac: "5.2 and 5.3" },
]

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <>{value}</>
  return value ? <><Check size={18} aria-hidden="true" /><span className="sr-only">Included</span></> : <><Minus size={18} aria-hidden="true" /><span className="sr-only">Not included</span></>
}

export default function BlenderToObsPage() {
  const availability = checkoutAvailability()
  const url = getAbsoluteUrl(OBS_PATH)
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "SoftwareApplication", "@id": `${url}#software`, name: "Blender to OBS", url, description: OBS_DESCRIPTION, softwareVersion: "0.12.2", applicationCategory: "MultimediaApplication", operatingSystem: "Windows x64; separate experimental Apple Silicon preview", softwareRequirements: "Windows: Blender 4.5 and 5.0-5.3 families with Vulkan; OBS 32.1.2 tested. Experimental Mac preview: Blender 5.2/5.3.", creator: { "@id": ORGANIZATION_ID }, image: getAbsoluteUrl(OBS_IMAGE), sameAs: [OBS_STORE], license: "https://www.gnu.org/licenses/gpl-3.0.html",
      ...(availability["blender-to-obs"] && availability.environment === "live" ? { offers: { "@type": "Offer", price: OBS_EDITION.price, priceCurrency: OBS_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: OBS_DESCRIPTION, datePublished: "2026-11-08", dateModified: "2026-12-03", inLanguage: "en", mainEntity: { "@id": `${url}#software` } },
    { "@type": "HowTo", "@id": `${url}#howto`, name: "Set up Blender to OBS on Windows", step: OBS_STEPS.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })) },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: OBS_FAQS.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Blender to OBS", path: OBS_PATH }]),
  ] }

  return <div className="store-page obs-page">
    <a className="rd-skip" href="#main">Skip to content</a><ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="obs-hero">
        <div className="obs-wrap"><div className="obs-hero-copy">
          <h1><span>Blender</span><span className="obs-to" aria-label="to">to</span><span>OBS</span></h1>
          <p className="obs-lede">Keep your tools. Clean up the audience view.</p>
          <p className="obs-summary">Send your working Blender viewport to OBS Studio, choose which overlays and panels your viewers see, and add the Shader Editor or Timeline as their own sources. Your workspace stays exactly as it is.</p>
          <div className="obs-actions">
            <a className="obs-btn" href="#buy">Get Blender to OBS for {formatPrice(OBS_EDITION.price)}</a>
            <a className="obs-btn obs-btn-quiet" href={OBS_DOCS} target="_blank" rel="noopener noreferrer"><BookOpen size={17} aria-hidden="true" /> Read the setup guide</a>
          </div>
          <p className="obs-fine">Version 0.12.2 for Windows x64 with Vulkan. A limited, experimental Mac preview is separate.</p>
        </div></div>

        <div className="obs-wrap">
          <div className="obs-monitors" role="group" aria-label="The same Blender scene in your workspace and in OBS">
            <figure className="obs-monitor">
              <figcaption><span className="obs-tag">Preview</span> Your Blender workspace</figcaption>
              <Image src="/images/blender-to-obs/visibility.webp" alt="Blender viewport with the Show in OBS panel listing overlays, gizmos and interface elements" width={2000} height={1000} priority sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
            <figure className="obs-monitor obs-monitor-live">
              <figcaption><span className="obs-tag obs-tag-live"><i aria-hidden="true" /> Program</span> What your audience sees</figcaption>
              <Image src={OBS_IMAGE} alt="Clean Blender scene captured in OBS without the working interface" width={2000} height={1000} priority sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
          </div>
        </div>
      </header>

      <section className="obs-wrap obs-section" aria-labelledby="obs-views">
        <h2 id="obs-views">Two views of the same scene.</h2>
        <p className="obs-intro-text">Selections, gizmos and panels help you create, but your viewers rarely need all of them. Blender to OBS separates what you work with from what you broadcast, without a second rendered viewport.</p>
        <div className="obs-table-scroll">
          <table className="obs-table">
            <caption className="sr-only">What stays in Blender and what reaches OBS</caption>
            <thead><tr><th scope="col">Element</th><th scope="col">In Blender, for you</th><th scope="col">In OBS, for viewers</th></tr></thead>
            <tbody>{VIEWS.map(([name, blender, obs]) => <tr key={name}><th scope="row">{name}</th><td data-label="In Blender">{blender}</td><td data-label="In OBS">{obs}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="obs-wrap obs-feature" aria-labelledby="obs-editors">
        <Image src="/images/blender-to-obs/editors.webp" alt="Blender editors arranged as separate sources in an OBS recording layout" width={2000} height={1000} sizes="(max-width: 900px) 100vw, 60vw" />
        <div>
          <h2 id="obs-editors">Show the nodes beside the result.</h2>
          <p>Add any open Blender editor as its own OBS source: the Shader Editor during a material breakdown, the Timeline while animating, the Outliner when explaining scene structure. Each source has its own format and framing, so your recording layout no longer has to match your workspace.</p>
          <p className="obs-note">Windows only. Keep captured editors visible and their Blender window restored. After opening another file, restart capture and add the editors again.</p>
        </div>
      </section>

      <section className="obs-wrap obs-feature obs-feature-flip" aria-labelledby="obs-keys">
        <Image src="/images/blender-to-obs/keys.webp" alt="Screencast keys showing Blender shortcuts during a recording" width={2000} height={1000} sizes="(max-width: 900px) 100vw, 60vw" />
        <div>
          <h2 id="obs-keys">Let viewers learn the shortcut, not just the result.</h2>
          <p>Turn on screencast keys and every keystroke appears in the OBS output, so a tutorial teaches the input behind each edit. Switch them off for a clean portfolio capture.</p>
          <p className="obs-note">Part of the Windows workflow. Not available in the Mac preview.</p>
        </div>
      </section>

      <section className="obs-wrap obs-section" aria-labelledby="obs-setup">
        <h2 id="obs-setup">Set up in five steps.</h2>
        <ol className="obs-steps">{OBS_STEPS.map(step => <li key={step}>{step}</li>)}</ol>
        <p className="obs-note">Format presets resize the real viewport or editor and can resize neighboring editors. OBS still controls resolution, FPS, quality and when recording starts.</p>
        <div className="obs-guides">
          <Link href={OBS_BLOG_PATH}>Guide: record a clean Blender viewport <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href={STREAM_GUIDE}>Guide: stream Blender on Twitch and YouTube <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="obs-wrap obs-section" aria-labelledby="obs-platforms">
        <h2 id="obs-platforms">Check your platform first.</h2>
        <p className="obs-intro-text">The full feature set runs on Windows. The native bridge is experimental: test your exact Blender build, GPU and driver before an important session. OBS 32.1.2 was tested; no frame rate is guaranteed.</p>
        <div className="obs-table-scroll">
          <table className="obs-table obs-table-compact">
            <caption className="sr-only">Blender to OBS features on Windows and on the Mac preview</caption>
            <thead><tr><th scope="col">Feature</th><th scope="col">Windows x64</th><th scope="col">Apple Silicon preview</th></tr></thead>
            <tbody>{PLATFORMS.map(row => <tr key={row.feature}><th scope="row">{row.feature}</th><td data-label="Windows x64"><Cell value={row.windows} /></td><td data-label="Mac preview"><Cell value={row.mac} /></td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="obs-wrap obs-section obs-faq" aria-labelledby="obs-faq">
        <h2 id="obs-faq">Questions before you buy</h2>
        {OBS_FAQS.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </section>

      <section className="aura-buy obs-buy" id="buy"><div className="obs-wrap">
        <h2>Put the focus on your work.</h2>
        <p>A one-time {formatPrice(OBS_EDITION.price)} purchase. Pay with PayPal for a direct download, or buy through Superhive.</p>
        <ProductCheckout edition="blender-to-obs" available={availability["blender-to-obs"]} environment={availability.environment} />
        <p className="obs-note">Installation help: <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a>. <Link href="/shop">See all Bevel Graphics addons</Link>.</p>
      </div></section>
    </main><ShopFooter />
  </div>
}
