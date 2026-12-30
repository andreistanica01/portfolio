import type { Metadata } from "next"
import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { Limelight, Yellowtail } from "next/font/google"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { LightWords, MotionEffects } from "@/components/shop/motion"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { OCEAN_DRIVE_EDITION, formatPrice } from "@/lib/shop/catalog"
import { OCEAN_BUILDINGS, OCEAN_CHRISTMAS, OCEAN_DESCRIPTION, OCEAN_FAQS, OCEAN_IMAGE, OCEAN_IMAGE_ROOT, OCEAN_MOODS, OCEAN_PATH, OCEAN_STORE, OCEAN_UPDATED_AT } from "@/lib/shop/ocean-drive"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "../motion.css"
import "./ocean.css"

export const dynamic = "force-dynamic"

// Art Deco hotel lettering plus a neon script, the two type voices of Ocean Drive signage.
const deco = Limelight({ subsets: ["latin"], weight: "400", variable: "--font-od-deco", display: "swap" })
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-od-script", display: "swap" })

const title = "Ocean Drive: Miami Art Deco Street Scene for Blender"
const description = "Miami Art Deco street scene for Blender: 14 neon hotels and a full city, with day, sunset and night light, wet roads and a Christmas version for Cycles."
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  keywords: ["Ocean Drive Blender", "Miami street scene", "Vice City 3D environment", "Art Deco buildings Blender", "neon city scene Cycles", "Blender Christmas scene", "Bevel Graphics"],
  alternates: { canonical: OCEAN_PATH },
  openGraph: { title, description, url: OCEAN_PATH, type: "website", images: [{ url: OCEAN_IMAGE, width: 1920, height: 1080, alt: "Ocean Drive Miami street scene for Blender, split between the neon sunset street and the snowy Christmas version" }] },
  twitter: { card: "summary_large_image", title, description, images: [OCEAN_IMAGE] },
}

const price = formatPrice(OCEAN_DRIVE_EDITION.price)
const image = (file: string) => `${OCEAN_IMAGE_ROOT}${file}.webp`
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

const features = [
  { title: "Fourteen neon hotels", text: "Stepped towers, curved corners and neon fins, plus two city blocks. Each building has its own colours and its own collection." },
  { title: "A city behind them", text: "Streets and buildings carry on around both road bends, down to a beach with umbrellas and a lifeguard tower." },
  { title: "Day, sunset and night", text: "Pick a World and the sky, neon, windows, street lamps and headlights all change with it." },
  { title: "Dry road or soaked", text: "Road Wetness adds puddles and reflections. Puddle Seed moves them until they sit where your shot needs them." },
]
const specs = [
  ["Files", "2 .blend scenes, textures packed"],
  ["Made in", "Blender 5.3"],
  ["Also works in", "Blender 5.2"],
  ["Renderer", "Cycles"],
  ["Vehicles", "195, with working headlights"],
  ["Interiors", "128 rooms, 50 shops and cafés"],
  ["Geometry", "High poly, not game ready"],
  ["License", "Royalty free"],
]
const uses = ["Environment and concept art", "Retro and synthwave renders", "Animated city backdrops", "Car and product scenes", "Portfolio shots and social posts"]

export default function OceanDrivePage() {
  const url = getAbsoluteUrl(OCEAN_PATH)
  const availability = checkoutAvailability()
  const canBuy = availability[OCEAN_DRIVE_EDITION.id]
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Product", "@id": `${url}#product`, name: "Ocean Drive – Miami Art Deco Street Scene", url, description: OCEAN_DESCRIPTION, image: [getAbsoluteUrl(OCEAN_IMAGE), ...OCEAN_BUILDINGS.map((building) => getAbsoluteUrl(image(building.file)))], brand: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Bevel Graphics" }, sameAs: [OCEAN_STORE],
      ...(canBuy && availability.environment === "live" ? { offers: { "@type": "Offer", price: OCEAN_DRIVE_EDITION.price, priceCurrency: OCEAN_DRIVE_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description: OCEAN_DESCRIPTION, dateModified: OCEAN_UPDATED_AT, inLanguage: "en", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#product` } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: OCEAN_FAQS.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Ocean Drive", path: OCEAN_PATH }]),
  ] }

  return <div className={`store-page ocean mx-root ${deco.variable} ${script.variable}`}>
    <MotionEffects />
    <a className="rd-skip" href="#main">Skip to content</a><ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="od-hero">
        <Image className="od-hero-img" src={image("cover")} alt="" fill priority sizes="100vw" />
        <div className="od-hero-shade" aria-hidden="true" />
        <div className="od-wrap od-hero-copy">
          <p className="od-kicker mx-in" style={delay(50)}>Bevel Graphics presents</p>
          <h1><span className="od-title"><span className="mx-line"><span style={delay(140)}>Ocean Drive</span></span></span><span className="od-script mx-in" style={delay(420)}>Miami Street Scene</span></h1>
          <p className="od-lede mx-in" style={delay(520)}>Fourteen neon hotels with a whole city behind them, from the beach to the skyline. Pick day, sunset or night and render, with a snowy Christmas version included.</p>
          <div className="od-actions mx-in" style={delay(620)}>
            <a className="od-btn mx-shine" data-magnetic="" href="#buy">Get the scene · {price}</a>
            <a className="od-btn od-btn-ghost mx-shine" data-magnetic="" href="#moods">See it day to night</a>
          </div>
        </div>
        <div className="od-stripes" aria-hidden="true"><i /><i /><i /></div>
      </header>

      <div className="od-marquee" aria-label="Ocean Drive at a glance">
        <div className="od-wrap" data-reveal=""><span>Blender 5.2 + 5.3</span><span>Cycles</span><span>Day, sunset, night</span><span>Christmas version</span><span>Royalty free</span></div>
      </div>

      <section className="od-section od-wrap od-moods" id="moods" aria-labelledby="od-moods-title">
        <div className="od-head" data-reveal="">
          <p className="od-kicker">One street, three skies</p>
          <h2 id="od-moods-title">From <em className="mx-glint">golden hour</em> to neon night.</h2>
        </div>
        {OCEAN_MOODS.map((mood, index) => <input key={mood.id} className="od-mood-input" type="radio" name="od-mood" id={`od-mood-${mood.id}`} defaultChecked={index === 0} />)}
        <div className="od-mood-tabs" role="group" aria-label="Choose a time of day">
          {OCEAN_MOODS.map((mood) => <label key={mood.id} htmlFor={`od-mood-${mood.id}`} className={`od-tab od-tab-${mood.id}`}>{mood.label}</label>)}
        </div>
        <div className="od-postcard-wrap mx-chips" data-tilt="">
        <div className="od-chip mx-chip od-chip-a" aria-hidden="true"><i /><div><b>Renderer</b><span>Cycles</span></div></div>
        <div className="od-chip mx-chip od-chip-b" aria-hidden="true"><i /><div><b>Files</b><span>Miami + Christmas</span></div></div>
        <div className="od-chip mx-chip od-chip-c" aria-hidden="true"><i /><div><b>Made in</b><span>Blender 5.3</span></div></div>
        <div className="od-postcard">
          {OCEAN_MOODS.map((mood, index) => <figure key={mood.id} className={`od-mood od-mood-${mood.id}`}>
            <Image src={image(mood.id)} alt={mood.alt} width={1920} height={1080} sizes="(max-width: 1240px) 100vw, 1180px" priority={index === 0} />
            <figcaption><span>Greetings from</span> Ocean Drive · {mood.label}</figcaption>
          </figure>)}
        </div>
        </div>
        <p className="od-note">Rendered in Cycles. Day, Sunset and Night are three Worlds in the same file.</p>
      </section>

      <div className="od-wrap od-statement">
        <LightWords text="Golden hour on the boulevard. Neon after dark. Snow if you want it. The street is" accent="yours." />
      </div>

      <div className="mx-divider od-wrap" aria-hidden="true" />
      <section className="od-section od-wrap" aria-labelledby="od-features-title">
        <div className="od-head" data-reveal="">
          <p className="od-kicker">What&apos;s on the strip</p>
          <h2 id="od-features-title">Built like the <em className="mx-glint">real boulevard.</em></h2>
          <p className="od-text">A high-poly street inspired by Miami Beach&apos;s Art Deco district. Open the file, pick a time of day, frame your shot and render, or park your own car, character or product in front of it.</p>
        </div>
        <div className="od-features">{features.map((feature, index) => <article key={feature.title} data-reveal="" style={delay(index * 90)}><span className="od-num">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </section>

      <section className="od-hotels" aria-labelledby="od-hotels-title">
        <div className="od-wrap od-head" data-reveal="">
          <p className="od-kicker">The hotel row</p>
          <h2 id="od-hotels-title">Every facade, <em className="mx-glint">modeled.</em></h2>
        </div>
        <div className="od-wrap od-grid">
          {OCEAN_BUILDINGS.map((building, index) => <figure key={building.file} className="od-card" data-reveal="" style={delay((index % 4) * 90)}>
            <Image src={image(building.file)} alt={building.alt} width={1920} height={1080} sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 290px" />
            <figcaption>{building.name}</figcaption>
          </figure>)}
        </div>
      </section>

      <section className="od-section od-wrap" aria-labelledby="od-christmas-title">
        <div className="od-head" data-reveal="">
          <p className="od-kicker">The second file</p>
          <h2 id="od-christmas-title">Miami, with <em className="mx-glint">snow.</em></h2>
          <p className="od-text">Ocean Drive Christmas is the same street with palms wrapped in lights, garlands, wreaths and stars over the road. Set Winter Level from 0 for a warm Christmas to 100 for deep winter.</p>
        </div>
        <div className="od-grid od-grid-three">
          {OCEAN_CHRISTMAS.map((view, index) => <figure key={view.file} className="od-card" data-reveal="" style={delay(index * 90)}>
            <Image src={image(view.file)} alt={view.alt} width={1200} height={675} sizes="(max-width: 1000px) 100vw, 390px" />
            <figcaption>{view.name}</figcaption>
          </figure>)}
        </div>
      </section>

      <div className="mx-divider od-wrap" aria-hidden="true" />
      <section className="od-section od-wrap od-specs-wrap" aria-labelledby="od-specs-title">
        <div data-reveal="">
          <p className="od-kicker">The details</p>
          <h2 id="od-specs-title">Made for <em className="mx-glint">renders.</em></h2>
          <p className="od-text">Two .blend scenes with the hotels, city, vehicles, palms, beach and all three times of day. High poly by design: they are made for stills and animation, not for game engines.</p>
          <h3 className="od-subhead">Ideal for</h3>
          <ul className="od-uses">{uses.map((use) => <li key={use}>{use}</li>)}</ul>
        </div>
        <dl className="od-specs" data-reveal="" style={delay(120)}>{specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <div className="mx-divider od-wrap" aria-hidden="true" />
      <section className="od-section od-wrap od-faq" id="faq" aria-labelledby="od-faq-title">
        <div data-reveal=""><p className="od-kicker">Before you check in</p><h2 id="od-faq-title">Questions.</h2></div>
        <div data-reveal="" style={delay(120)}>{OCEAN_FAQS.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="od-buy aura-buy" id="buy" aria-labelledby="od-buy-title">
        <Image className="od-buy-img" src={image("night")} alt="" fill sizes="100vw" />
        <div className="od-buy-shade" aria-hidden="true" />
        <div className="od-wrap">
          <p className="od-kicker" data-reveal="">Ocean Drive by Bevel Graphics</p>
          <h2 id="od-buy-title" data-reveal="">Your <em className="mx-glint">Miami</em> backdrop.</h2>
          <p className="od-text">Both files: Ocean Drive with day, sunset and night, and Ocean Drive Christmas with adjustable snow. A one-time {price} purchase.</p>
          <ProductCheckout edition={OCEAN_DRIVE_EDITION.id} available={canBuy} environment={availability.environment} />
          <p className="od-text od-small">Questions: <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a> · <Link href="/shop">All products</Link></p>
        </div>
        <div className="od-stripes od-stripes-bottom" aria-hidden="true"><i /><i /><i /></div>
      </section>
    </main>
    <ShopFooter />
  </div>
}
