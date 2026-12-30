import type { Metadata } from "next"
import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { Archivo } from "next/font/google"
import { ArrowUpRight } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { LightWords, MotionEffects } from "@/components/shop/motion"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { NEON_GARAGE_EDITION, formatPrice } from "@/lib/shop/catalog"
import { NEON_BLOG_PATH, NEON_CAMERAS, NEON_DESCRIPTION, NEON_FAQS, NEON_IMAGE, NEON_IMAGE_ROOT, NEON_PATH, NEON_STORE, NEON_UPDATED_AT } from "@/lib/shop/neon-garage"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "../motion.css"
import "./neon.css"

export const dynamic = "force-dynamic"

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-neon", display: "swap" })

const title = "Neon Garage: Car Render Scene for Blender"
const description = "Pre-lit neon garage for Blender car renders: area lights, editable materials and six ready camera angles. Drop in your car and render with Cycles."
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  keywords: ["Neon Garage", "Blender car render environment", "automotive studio Blender", "neon garage scene", "Cycles car lighting", "Bevel Graphics"],
  alternates: { canonical: NEON_PATH },
  openGraph: { title, description, url: NEON_PATH, type: "website", images: [{ url: NEON_IMAGE, width: 1920, height: 1080, alt: "Neon Garage automotive render environment for Blender with a yellow sports car under violet neon light" }] },
  twitter: { card: "summary_large_image", title, description, images: [NEON_IMAGE] },
}

const price = formatPrice(NEON_GARAGE_EDITION.price)
const image = (file: string) => `${NEON_IMAGE_ROOT}${file}.webp`
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

const features = [
  { tag: "Lighting", title: "Pre-lit studio", text: "Carefully placed area lights and emissive neon strips give realistic reflections and soft, controlled shadows. No lighting setup from scratch." },
  { tag: "Look", title: "Make it yours", text: "Colours, materials and lighting stay editable, with organised collections and clean material setups. Add your branding or dial in a different mood." },
  { tag: "Cameras", title: "Six angles, ready", text: "Six preset camera angles built for cars, motorcycles and hero objects that need a strong visual presence." },
  { tag: "Workflow", title: "Plug and render", text: "Open the .blend, place your model, make minor adjustments if needed and render. Ideal for portfolios, client work and social posts." },
]
const specs = [
  ["Format", ".blend scene"],
  ["Blender", "4.0 and newer (listed 4.0–5.3)"],
  ["Renderer", "Cycles"],
  ["Cameras", "6 preset angles"],
  ["License", "Royalty free"],
  ["Car", "Not included"],
]

export default function NeonGaragePage() {
  const url = getAbsoluteUrl(NEON_PATH)
  const availability = checkoutAvailability()
  const canBuy = availability[NEON_GARAGE_EDITION.id]
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Product", "@id": `${url}#product`, name: "Neon Garage – Automotive Render Environment", url, description: NEON_DESCRIPTION, image: [getAbsoluteUrl(NEON_IMAGE), ...NEON_CAMERAS.map((camera) => getAbsoluteUrl(image(camera.file)))], brand: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Bevel Graphics" }, sameAs: [NEON_STORE],
      ...(canBuy && availability.environment === "live" ? { offers: { "@type": "Offer", price: NEON_GARAGE_EDITION.price, priceCurrency: NEON_GARAGE_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: NEON_DESCRIPTION, dateModified: NEON_UPDATED_AT, inLanguage: "en", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#product` } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: NEON_FAQS.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Neon Garage", path: NEON_PATH }]),
  ] }

  return <div className={`store-page neon mx-root ${archivo.variable}`}>
    <MotionEffects />
    <a className="rd-skip" href="#main">Skip to content</a><ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="neon-hero">
        <Image className="neon-hero-img" src={image("camera-04")} alt="Close-up of the rear wheel and wing of a yellow sports car against roller-shutter walls" fill priority sizes="100vw" />
        <div className="neon-hero-shade" aria-hidden="true" />
        <div className="neon-wrap neon-hero-copy">
          <p className="neon-kicker mx-in" style={delay(40)}>bevelgraphics</p>
          <h1><span className="mx-line"><span style={delay(120)}>Neon</span></span><span className="mx-line"><span style={delay(220)}>Garage</span></span></h1>
          <span className="neon-rule mx-in" style={delay(380)} aria-hidden="true" />
          <p className="neon-sub mx-in" style={delay(440)}>Automotive render environment</p>
          <p className="neon-lede mx-in" style={delay(520)}>A pre-lit studio for clean reflections, dramatic lighting and professional renders, straight out of the box.</p>
          <div className="neon-actions mx-in" style={delay(620)}>
            <a className="neon-btn mx-shine" data-magnetic="" href="#buy">Get the scene · {price}</a>
            <span className="neon-tag">Blender ready</span>
          </div>
        </div>
      </header>

      <div className="neon-strip" aria-label="Neon Garage at a glance">
        <div className="neon-wrap" data-reveal=""><span><b>6</b> camera angles</span><span><b>Cycles</b> optimised</span><span><b>Neon</b> + area lights</span><span><b>Your</b> car, your brand</span></div>
      </div>

      <section className="neon-section neon-wrap">
        <div data-reveal="">
        <p className="neon-kicker">The environment</p>
        <h2>Drop in your car.<br /><em className="mx-glint">Render.</em></h2>
        <p className="neon-text">Built specifically for cars, motorcycles and hero objects. The garage adds depth, contrast and drama around your model, while the scene stays light: clean topology, efficient lighting and a low-clutter structure with no heavy simulations.</p>
        </div>
        <div className="neon-features">{features.map((feature, index) => <article key={feature.title} data-reveal="" style={delay(index * 90)}><span className="neon-index">0{index + 1} · {feature.tag}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </section>

      <section className="neon-gallery" aria-labelledby="neon-cameras">
        <div className="neon-wrap" data-reveal="">
          <p className="neon-kicker">Camera angles</p>
          <h2 id="neon-cameras">Six views. <em className="mx-glint">No setup.</em></h2>
        </div>
        <div className="neon-wrap neon-grid">
          {NEON_CAMERAS.map((camera, index) => <figure key={camera.file} className="neon-shot" data-reveal="" style={delay((index % 3) * 90)}>
            <Image src={image(camera.file)} alt={camera.alt} width={1920} height={1080} sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 400px" />
            <figcaption>CAM 0{index + 1} · {camera.label}</figcaption>
          </figure>)}
        </div>
        <p className="neon-wrap neon-credit">Preview renders show a Porsche model by Lionsharp Studios, for demonstration only. The car is not included.</p>
      </section>

      <div className="neon-wrap neon-statement">
        <LightWords text="Six cameras, neon on both walls, and one job left for you:" accent="render." />
      </div>

      <div className="mx-divider neon-wrap" aria-hidden="true" />
      <section className="neon-section neon-wrap neon-specs-wrap">
        <div data-reveal="">
          <p className="neon-kicker">What you get</p>
          <h2>Light scene.<br /><em className="mx-glint">Heavy look.</em></h2>
          <p className="neon-text">One .blend file with the garage, its lights, materials and six cameras, organised into collections so you can swap colours or add your own signage quickly.</p>
          <Link className="neon-link" href={NEON_BLOG_PATH}>Read the car render setup guide <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <dl className="neon-specs" data-reveal="" style={delay(120)}>{specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <div className="mx-divider neon-wrap" aria-hidden="true" />
      <section className="neon-section neon-wrap neon-faq" id="faq">
        <div data-reveal=""><p className="neon-kicker">Before you render</p><h2>Questions.</h2></div>
        <div data-reveal="" style={delay(120)}>{NEON_FAQS.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="neon-buy aura-buy" id="buy">
        <Image className="neon-buy-img" src={image("camera-01")} alt="" fill sizes="100vw" />
        <div className="neon-buy-shade" aria-hidden="true" />
        <div className="neon-wrap">
          <p className="neon-kicker" data-reveal="">Neon Garage by Bevel Graphics</p>
          <h2 data-reveal="">Park it. <em className="mx-glint">Light it.</em> Render it.</h2>
          <p className="neon-text">The Neon Garage .blend scene with lights, materials and six cameras, plus 12 months of updates and support. Car not included.</p>
          <ProductCheckout edition={NEON_GARAGE_EDITION.id} available={canBuy} environment={availability.environment} />
          <p className="neon-text neon-small">Questions: <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a> · <Link href="/shop">All products</Link></p>
        </div>
      </section>
    </main>
    <ShopFooter />
  </div>
}
