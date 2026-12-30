import type { Metadata } from "next"
import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Check, Eye, EyeOff, Minus } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { LightWords, MotionEffects } from "@/components/shop/motion"
import { OBS_PATH, OBS_BLOG_PATH, OBS_IMAGE, OBS_DESCRIPTION, OBS_FAQS, OBS_STEPS, OBS_STORE, OBS_DOCS, OBS_VERSION } from "@/lib/shop/blender-to-obs"
import { OBS_EDITION, formatPrice } from "@/lib/shop/catalog"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "../motion.css"
import "./obs.css"

export const dynamic = "force-dynamic"

const title = "Blender to OBS: Clean Viewport Capture Addon"
const description = "Send a clean Blender viewport to OBS Studio while you keep your working tools. Output-only visibility controls and separate editor sources on Windows."
const STREAM_GUIDE = "/blog/stream-blender-live-on-twitch-and-youtube-with-obs"
const price = formatPrice(OBS_EDITION.price)
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  alternates: { canonical: OBS_PATH },
  openGraph: { title, description, url: OBS_PATH, type: "website", images: [{ url: OBS_IMAGE, width: 2000, height: 1000, alt: "Blender to OBS clean viewport capture" }] },
  twitter: { card: "summary_large_image", title, description, images: [OBS_IMAGE] },
}

// What the creator keeps in Blender versus what the audience receives in OBS.
const VIEWS: { name: string; blender: string; obs: string; shown: boolean }[] = [
  { name: "Gizmos, selection and measurements", blender: "Stay on while you work", obs: "Shown only if you tick them in Show in OBS", shown: false },
  { name: "Toolbars, header and sidebar", blender: "Exactly where you left them", obs: "Left out, or included when they explain a step", shown: false },
  { name: "Shader Editor, Timeline, Outliner", blender: "Part of your workspace layout", obs: "Separate sources you can place anywhere", shown: true },
  { name: "Shortcuts you press", blender: "Nothing extra on screen", obs: "Optional screencast keys", shown: true },
  { name: "Resolution, FPS and recording", blender: "No change", obs: "Set in OBS, which records or streams as usual", shown: true },
]

const FEATURES = [
  { tag: "Visibility", image: "/images/blender-to-obs/visibility.webp", alt: "Blender viewport with the Show in OBS panel listing overlays, gizmos and interface elements", title: "Choose what viewers see", text: "Tick overlays, gizmos and interface elements on or off for the OBS output only. Your Blender workspace keeps every tool where you left it." },
  { tag: "Sources", image: "/images/blender-to-obs/editors.webp", alt: "Blender editors arranged as separate sources in an OBS recording layout", title: "Editors as their own sources", text: "Add the Shader Editor, Timeline or Outliner as separate OBS sources, each with its own format and framing. Show the nodes beside the result." },
  { tag: "Keys", image: "/images/blender-to-obs/keys.webp", alt: "Screencast keys showing Blender shortcuts during a recording", title: "Screencast keys", text: "Every shortcut you press appears in the OBS output, so a tutorial teaches the input behind each edit. Switch it off for clean portfolio captures." },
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

// Decorative OBS "Sources" dock in the hero mock-up.
const DOCK = [
  { name: "Blender Viewport", on: true },
  { name: "Shader Editor", on: true },
  { name: "Timeline", on: false },
  { name: "Screencast Keys", on: true },
]

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <>{value}</>
  return value ? <><Check size={18} aria-hidden="true" /><span className="sr-only">Included</span></> : <><Minus size={18} aria-hidden="true" /><span className="sr-only">Not included</span></>
}

export default function BlenderToObsPage() {
  const availability = checkoutAvailability()
  const url = getAbsoluteUrl(OBS_PATH)
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "SoftwareApplication", "@id": `${url}#software`, name: "Blender to OBS", url, description: OBS_DESCRIPTION, softwareVersion: OBS_VERSION, applicationCategory: "MultimediaApplication", operatingSystem: "Windows x64; separate experimental Apple Silicon preview", softwareRequirements: "Windows: Blender 4.5 and 5.0-5.3 families with Vulkan; OBS 32.1.2 tested. Experimental Mac preview: Blender 5.2/5.3.", creator: { "@id": ORGANIZATION_ID }, image: getAbsoluteUrl(OBS_IMAGE), sameAs: [OBS_STORE], license: "https://www.gnu.org/licenses/gpl-3.0.html",
      ...(availability["blender-to-obs"] && availability.environment === "live" ? { offers: { "@type": "Offer", price: OBS_EDITION.price, priceCurrency: OBS_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: OBS_DESCRIPTION, datePublished: "2026-11-08", dateModified: "2026-12-09", inLanguage: "en", mainEntity: { "@id": `${url}#software` } },
    { "@type": "HowTo", "@id": `${url}#howto`, name: "Set up Blender to OBS on Windows", step: OBS_STEPS.map((text, index) => ({ "@type": "HowToStep", position: index + 1, text })) },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: OBS_FAQS.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Blender to OBS", path: OBS_PATH }]),
  ] }

  return <div className="store-page obs-page mx-root">
    <MotionEffects />
    <a className="rd-skip" href="#main">Skip to content</a><ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="obs-hero">
        <div className="obs-wrap obs-hero-grid">
          <div className="obs-hero-copy">
            <p className="obs-onair mx-in" style={delay(40)}><i aria-hidden="true" /> On air</p>
            <h1><span className="mx-line"><span style={delay(120)}>Blender <span className="obs-arrow" aria-label="to">→</span> OBS</span></span></h1>
            <p className="obs-lede mx-in" style={delay(380)}>Keep your tools. Clean up the audience view.</p>
            <p className="obs-summary mx-in" style={delay(460)}>Send your working Blender viewport to OBS Studio, choose which overlays and panels your viewers see, and add the Shader Editor or Timeline as their own sources. Your workspace stays exactly as it is.</p>
            <div className="obs-actions mx-in" style={delay(560)}>
              <a className="obs-btn mx-shine" data-magnetic="" href="#buy">Get it for {price}</a>
              <a className="obs-btn obs-btn-quiet mx-shine" data-magnetic="" href={OBS_DOCS} target="_blank" rel="noopener noreferrer"><BookOpen size={17} aria-hidden="true" /> Setup guide</a>
            </div>
            <ul className="obs-chips mx-in" style={delay(640)} aria-label="Requirements">
              <li>v{OBS_VERSION}</li><li>Windows x64</li><li>Vulkan</li><li>OBS 32.1.2 tested</li>
            </ul>
          </div>
        </div>

        <div className="obs-wrap">
          <div className="obs-studio mx-chips" data-tilt="">
            <div className="mx-chip obs-fchip-a" aria-hidden="true"><i /><div><b>Viewport</b><span>Shared, not re-rendered</span></div></div>
            <div className="mx-chip obs-fchip-b" aria-hidden="true"><i /><div><b>Editors</b><span>Separate OBS sources</span></div></div>
            <div className="mx-chip obs-fchip-c" aria-hidden="true"><i /><div><b>Price</b><span>{price} once</span></div></div>
            <div className="obs-studio-bar" aria-hidden="true"><span /><span /><span /><b>Studio Mode</b></div>
            <div className="obs-monitors" role="group" aria-label="The same Blender scene in your workspace and in OBS">
              <figure className="obs-monitor">
                <figcaption><span className="obs-tag">Preview</span> Your Blender workspace</figcaption>
                <Image src="/images/blender-to-obs/visibility.webp" alt="Blender viewport with the Show in OBS panel listing overlays, gizmos and interface elements" width={2000} height={1000} priority sizes="(max-width: 900px) 100vw, 50vw" />
              </figure>
              <div className="obs-transition" aria-hidden="true"><span>Transition</span><b>→</b></div>
              <figure className="obs-monitor obs-monitor-live">
                <figcaption><span className="obs-tag obs-tag-live"><i aria-hidden="true" /> Program</span> What your audience sees</figcaption>
                <Image src={OBS_IMAGE} alt="Clean Blender scene captured in OBS without the working interface" width={2000} height={1000} priority sizes="(max-width: 900px) 100vw, 50vw" />
              </figure>
            </div>
            <div className="obs-docks" aria-hidden="true">
              <div className="obs-dock"><p>Scenes</p><ul><li className="obs-dock-on">Blender tutorial</li><li>Portfolio capture</li></ul></div>
              <div className="obs-dock"><p>Sources</p><ul>{DOCK.map(item => <li key={item.name} className={item.on ? "obs-dock-on" : ""}>{item.on ? <Eye size={14} /> : <EyeOff size={14} />} {item.name}</li>)}</ul></div>
              <div className="obs-dock obs-dock-controls"><p>Controls</p><span className="obs-ctl obs-ctl-rec"><i /> Start Recording</span><span className="obs-ctl">Start Streaming</span></div>
            </div>
          </div>
        </div>
      </header>

      <section className="obs-wrap obs-section" aria-labelledby="obs-views">
        <div className="obs-head" data-reveal="">
          <p className="obs-kicker">Two views, one scene</p>
          <h2 id="obs-views">Work with everything. <em className="mx-glint">Broadcast only what matters.</em></h2>
          <p className="obs-intro-text">Selections, gizmos and panels help you create, but your viewers rarely need all of them. Blender to OBS separates what you work with from what you broadcast, without a second rendered viewport.</p>
        </div>
        <div className="obs-compare" data-reveal="" role="table" aria-label="What stays in Blender and what reaches OBS">
          <div className="obs-compare-row obs-compare-head" role="row"><span role="columnheader">Element</span><span role="columnheader">In Blender, for you</span><span role="columnheader">In OBS, for viewers</span></div>
          {VIEWS.map(view => <div className="obs-compare-row" role="row" key={view.name}>
            <span role="rowheader">{view.name}</span>
            <span role="cell" data-label="In Blender">{view.blender}</span>
            <span role="cell" data-label="In OBS" className={view.shown ? "obs-out obs-out-on" : "obs-out"}>{view.shown ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}{view.obs}</span>
          </div>)}
        </div>
      </section>

      <div className="obs-wrap obs-statement">
        <LightWords text="Every gizmo stays on your screen. Your viewers see only the" accent="work." />
      </div>

      <div className="mx-divider obs-wrap" aria-hidden="true" />
      <section className="obs-wrap obs-section" aria-labelledby="obs-features">
        <div className="obs-head" data-reveal="">
          <p className="obs-kicker">What you get</p>
          <h2 id="obs-features">Three tools for <em className="mx-glint">cleaner recordings.</em></h2>
        </div>
        <div className="obs-cards">
          {FEATURES.map((feature, index) => <article className="obs-card" key={feature.title} data-reveal="" style={delay(index * 100)}>
            <div className="obs-card-img"><Image src={feature.image} alt={feature.alt} width={2000} height={1000} sizes="(max-width: 900px) 100vw, 400px" /></div>
            <p className="obs-card-tag">{feature.tag}</p>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>)}
        </div>
        <p className="obs-note">Editor sources, native interface capture and screencast keys are Windows features. Keep captured editors visible and their Blender window restored; after opening another file, restart capture and add the editors again.</p>
      </section>

      <div className="mx-divider obs-wrap" aria-hidden="true" />
      <section className="obs-wrap obs-section" aria-labelledby="obs-setup">
        <div className="obs-head" data-reveal="">
          <p className="obs-kicker">Setup</p>
          <h2 id="obs-setup">Live in <em className="mx-glint">five steps.</em></h2>
        </div>
        <ol className="obs-steps">{OBS_STEPS.map((step, index) => <li key={step} data-reveal="" style={delay(index * 80)}><span className="obs-step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol>
        <p className="obs-note">Format presets resize the real viewport or editor and can resize neighboring editors. OBS still controls resolution, FPS, quality and when recording starts.</p>
        <div className="obs-guides">
          <Link href={OBS_BLOG_PATH}>Guide: record a clean Blender viewport <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href={STREAM_GUIDE}>Guide: stream Blender on Twitch and YouTube <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <div className="mx-divider obs-wrap" aria-hidden="true" />
      <section className="obs-wrap obs-section" aria-labelledby="obs-platforms">
        <div className="obs-head" data-reveal="">
          <p className="obs-kicker">Compatibility</p>
          <h2 id="obs-platforms">Check your platform first.</h2>
          <p className="obs-intro-text">The full feature set runs on Windows. The native bridge is experimental: test your exact Blender build, GPU and driver before an important session. OBS 32.1.2 was tested; no frame rate is guaranteed.</p>
        </div>
        <div className="obs-table-scroll" data-reveal="">
          <table className="obs-table">
            <caption className="sr-only">Blender to OBS features on Windows and on the Mac preview</caption>
            <thead><tr><th scope="col">Feature</th><th scope="col">Windows x64</th><th scope="col">Apple Silicon preview</th></tr></thead>
            <tbody>{PLATFORMS.map(row => <tr key={row.feature}><th scope="row">{row.feature}</th><td data-label="Windows x64"><Cell value={row.windows} /></td><td data-label="Mac preview"><Cell value={row.mac} /></td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <div className="mx-divider obs-wrap" aria-hidden="true" />
      <section className="obs-wrap obs-section obs-faq" aria-labelledby="obs-faq">
        <div data-reveal=""><p className="obs-kicker">FAQ</p><h2 id="obs-faq">Questions before you buy.</h2></div>
        <div data-reveal="" style={delay(120)}>{OBS_FAQS.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="aura-buy obs-buy" id="buy" aria-labelledby="obs-buy-title"><div className="obs-wrap">
        <p className="obs-onair" data-reveal=""><i aria-hidden="true" /> Ready when you are</p>
        <h2 id="obs-buy-title" data-reveal="">Put the focus on <em className="mx-glint">your work.</em></h2>
        <p>A one-time {price} purchase. Pay with PayPal for a direct download, or buy through Superhive.</p>
        <ProductCheckout edition="blender-to-obs" available={availability["blender-to-obs"]} environment={availability.environment} />
        <p className="obs-note">Installation help: <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a>. <Link href="/shop">See all Bevel Graphics addons</Link>.</p>
      </div></section>
    </main><ShopFooter />
  </div>
}
