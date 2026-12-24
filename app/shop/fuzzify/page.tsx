import type { Metadata } from "next"
import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { Caprasimo, Caveat, Figtree } from "next/font/google"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { ProductCheckout } from "@/components/shop/product-checkout"
import { CompareSlider } from "@/components/shop/compare-slider"
import { LightWords, MotionEffects } from "@/components/shop/motion"
import { checkoutAvailability } from "@/lib/shop/paypal"
import { FUZZIFY_EDITION, formatPrice } from "@/lib/shop/catalog"
import { FUZZIFY_BLOG_PATH, FUZZIFY_DESCRIPTION, FUZZIFY_DOCS, FUZZIFY_FAQS, FUZZIFY_FINISHES, FUZZIFY_IMAGE, FUZZIFY_IMAGE_ROOT, FUZZIFY_PATH, FUZZIFY_STEPS, FUZZIFY_STORE, FUZZIFY_UPDATED_AT, FUZZIFY_VERSION } from "@/lib/shop/fuzzify"
import { getAbsoluteUrl, getBreadcrumbJsonLd, ORGANIZATION_ID, WEBSITE_ID, serializeJsonLd } from "@/lib/seo"
import "../store.css"
import "../motion.css"
import "./fuzzify.css"

export const dynamic = "force-dynamic"

// The type of the Fuzzify brand: icing-soft display, handwritten notes, plain body.
const display = Caprasimo({ subsets: ["latin"], weight: "400", variable: "--font-fz-display", display: "swap" })
const hand = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-fz-hand", display: "swap" })
const body = Figtree({ subsets: ["latin"], variable: "--font-fz-body", display: "swap" })

const price = formatPrice(FUZZIFY_EDITION.price)
const title = "Fuzzify: Rug, Yarn & Fur Addon for Blender"
const description = `Cover any Blender model in rug pile, yarn loops or fur and keep its colors. Six finishes, whole scenes in one click, fully reversible. ${price}, one-time.`
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  keywords: ["Fuzzify", "Blender fur addon", "Blender rug addon", "Blender yarn", "fluffy Blender addon", "Blender carpet", "Blender plush", "Blender hair curves", "Bevel Graphics"],
  alternates: { canonical: FUZZIFY_PATH },
  openGraph: { title, description, type: "website", url: FUZZIFY_PATH, locale: "en_US", images: [{ url: FUZZIFY_IMAGE, width: 1920, height: 1080, alt: "Fuzzify Blender addon by Bevel Graphics: a kitchen scene covered in soft yarn loops" }] },
  twitter: { card: "summary_large_image", title, description, images: [FUZZIFY_IMAGE] },
}

const image = (file: string) => `${FUZZIFY_IMAGE_ROOT}${file}.webp`
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

const specs = [
  ["Version", FUZZIFY_VERSION],
  ["Yarn and Rug Shader", "Blender 4.2 or newer"],
  ["Fur and dynamics", "Blender 5.2 or newer"],
  ["Tested in", "4.2, 4.5, 5.2, 5.3"],
  ["Renderers", "Cycles and EEVEE"],
  ["Other addons needed", "None, works offline"],
  ["License", "GNU GPL"],
]
const poses = [
  { file: "cat-rest", name: "Rest", alt: "Fluffy cat character in its rest pose, made with Fuzzify" },
  { file: "cat-tilt", name: "Head tilt", alt: "The same fluffy cat with its head tilted, fur following the rig" },
  { file: "cat-swish", name: "Tail swish", alt: "The same fluffy cat swishing its tail, fur following the rig" },
]

export default function FuzzifyPage() {
  const availability = checkoutAvailability()
  const canBuy = availability[FUZZIFY_EDITION.id]
  const url = getAbsoluteUrl(FUZZIFY_PATH)
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en", datePublished: FUZZIFY_UPDATED_AT, dateModified: FUZZIFY_UPDATED_AT, isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORGANIZATION_ID }, mainEntity: { "@id": `${url}#software` } },
    { "@type": "SoftwareApplication", "@id": `${url}#software`, name: "Fuzzify", url, description: FUZZIFY_DESCRIPTION, applicationCategory: "DesignApplication", softwareVersion: FUZZIFY_VERSION, softwareRequirements: "Blender 4.2 or newer; fur finishes need Blender 5.2 or newer", featureList: FUZZIFY_FINISHES.map((finish) => `${finish.name}: ${finish.text}`), image: getAbsoluteUrl(FUZZIFY_IMAGE), softwareHelp: FUZZIFY_DOCS, license: "https://www.gnu.org/licenses/gpl-3.0.html", creator: { "@id": ORGANIZATION_ID }, publisher: { "@id": ORGANIZATION_ID }, sameAs: [FUZZIFY_STORE],
      ...(canBuy && availability.environment === "live" ? { offers: { "@type": "Offer", price: FUZZIFY_EDITION.price, priceCurrency: FUZZIFY_EDITION.currency, availability: "https://schema.org/InStock", url: `${url}#buy`, seller: { "@id": ORGANIZATION_ID } } } : {}) },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: FUZZIFY_FAQS.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: "Fuzzify", path: FUZZIFY_PATH }]),
  ] }

  return <div className={`store-page fuzz mx-root ${display.variable} ${hand.variable} ${body.variable}`}>
    <MotionEffects />
    <a className="rd-skip" href="#main">Skip to content</a><ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <main id="main">
      <header className="fz-wrap fz-hero">
        <div className="fz-hero-copy">
          <h1><span className="mx-line"><span style={delay(100)}>Fuzzify</span></span></h1>
          <p className="fz-hand mx-in" style={delay(380)}>make it soft</p>
          <p className="fz-lede mx-in" style={delay(460)}>A Blender addon that covers your models in rug pile, yarn loops or fur. They keep their own colors and patterns, and one click brings the originals back.</p>
          <div className="fz-actions mx-in" style={delay(560)}>
            <a className="fz-btn mx-shine" data-magnetic="" href="#buy">Get Fuzzify · {price}</a>
            <a className="fz-btn fz-btn-ghost mx-shine" data-magnetic="" href="#finishes">See the six finishes</a>
          </div>
          <p className="fz-note mx-in" style={delay(640)}>Version {FUZZIFY_VERSION}. Yarn needs Blender 4.2+, fur needs 5.2+.</p>
        </div>
        <figure className="fz-hero-frame mx-in" style={delay(300)}>
          <CompareSlider priority initial={42} width={1400} height={1319} label="Compare the original kitchen with the fuzzified one"
            before={{ src: image("kitchen-before"), alt: "Cozy kitchen scene in Blender with its original materials", label: "Before" }}
            after={{ src: image("kitchen-after"), alt: "The same kitchen covered in yarn loops by Fuzzify", label: "Fuzzified" }} />
          <figcaption>1,052 objects, 3.4 million loops, one click. Scene: &ldquo;Cozy Kitchen&rdquo; by Nicole Morena.</figcaption>
        </figure>
      </header>

      <section className="fz-section fz-wrap" id="finishes" aria-labelledby="fz-finishes-title">
        <h2 id="fz-finishes-title" data-reveal="">Six ways <em>to be soft</em></h2>
        <p className="fz-text" data-reveal="">Three yarns, two furs and a material with no added geometry. Switch between them at any time, and your colors carry over.</p>
        <div className="fz-finishes">
          {FUZZIFY_FINISHES.map((finish, index) => <input key={finish.id} className="fz-finish-input" type="radio" name="fz-finish" id={`fz-${finish.id}`} aria-label={finish.name} defaultChecked={index === 0} />)}
          <div className="fz-finish-tabs">
            {FUZZIFY_FINISHES.map((finish) => <label key={finish.id} htmlFor={`fz-${finish.id}`}><Image src={image(`finish-${finish.id}`)} alt="" width={900} height={900} sizes="64px" /><span>{finish.name}<small>{finish.kind}</small></span></label>)}
          </div>
          <div className="fz-finish-view">
            {FUZZIFY_FINISHES.map((finish) => <figure key={finish.id}>
              <Image src={image(`finish-${finish.id}`)} alt={finish.alt} width={900} height={900} sizes="(max-width: 1000px) 100vw, 640px" />
              <figcaption><strong>{finish.name}</strong> {finish.text} <span>{finish.needs}</span></figcaption>
            </figure>)}
          </div>
        </div>
      </section>

      <div className="fz-wrap fz-statement"><LightWords text="Pick a look. Click once. The whole scene goes" accent="soft." /></div>

      <section className="fz-section fz-wrap fz-split" aria-labelledby="fz-viewport-title">
        <div data-reveal="">
          <h2 id="fz-viewport-title">Light while you work. <em>Full when you render.</em></h2>
          <p className="fz-text">The viewport shows 20% of the yarn by default, and about a million loops at most for objects applied together. Your render uses all of it.</p>
          <p className="fz-text">Yarn size adjusts by itself: fine on a cup, about 4 times thicker on a sofa, so the fuzz still shows from across the room. Objects applied together share one size.</p>
        </div>
        <div className="fz-frame" data-reveal="" style={delay(120)}>
          <CompareSlider width={1600} height={900} label="Compare the 20% viewport preview with the full render"
            before={{ src: image("viewport-20"), alt: "Kitchen scene close-up with 20 percent of the yarn loops shown in the viewport", label: "Viewport 20%" }}
            after={{ src: image("viewport-full"), alt: "The same close-up rendered with every yarn loop", label: "Render 100%" }} />
        </div>
      </section>

      <section className="fz-section fz-wrap" aria-labelledby="fz-more-title">
        <h2 id="fz-more-title" data-reveal="">Your model, <em>your rules</em></h2>
        <div className="fz-cards">
          <article className="fz-card fz-card-wide" data-reveal="">
            <Image className="fz-colors" src={image("colors")} alt="The same fuzzy stand mixer in its original pink, in mint and in butter yellow" width={1600} height={900} sizes="(max-width: 1000px) 100vw, 660px" />
            <h3>New yarn color, same material</h3>
            <p>Yarn takes its color from your textures. Strand Color swaps that for a solid color, an image or a tinted image, and leaves the surface below alone.</p>
          </article>
          <article className="fz-card" data-reveal="" style={delay(90)}>
            <div className="fz-stools"><Image src={image("stool-edit")} alt="Stool in Blender Edit Mode with only the seat faces selected" width={700} height={840} sizes="220px" /><Image src={image("stool-after")} alt="The same stool with a soft mint seat and plain legs" width={700} height={840} sizes="220px" /></div>
            <h3>Only the faces you pick</h3>
            <p>Select faces in Edit Mode and apply. The rest of the mesh keeps its own material.</p>
          </article>
          <article className="fz-card" data-reveal="">
            <h3>Fur you can comb</h3>
            <p>Groom Guides opens Blender&apos;s own brushes, so you can comb, cut, grow, smooth or puff the coat. Grooming is kept when you change other settings. Optional XPBD dynamics add motion and are still experimental.</p>
          </article>
          <article className="fz-card fz-card-wide fz-card-berry" data-reveal="" style={delay(90)}>
            <h3>Not sure? Restore.</h3>
            <p>Fuzzify never edits your materials. It works on its own copies, so Restore Selected or Restore All removes the pile and puts every original back. On the kitchen above, that takes under a second.</p>
          </article>
        </div>
      </section>

      <section className="fz-section fz-wrap" aria-labelledby="fz-rig-title">
        <h2 id="fz-rig-title" data-reveal="">Pose it. <em>The fluff follows.</em></h2>
        <p className="fz-text" data-reveal="">Rugs and fur follow armatures, moving modifiers and animated shape keys, in playback and in the render. Select just the rig and Fuzzify finds the meshes it moves.</p>
        <div className="fz-poses">{poses.map((pose, index) => <figure key={pose.file} data-reveal="" style={delay(index * 90)}><Image src={image(pose.file)} alt={pose.alt} width={700} height={750} sizes="(max-width: 700px) 100vw, 380px" /><figcaption>{pose.name}</figcaption></figure>)}</div>
      </section>

      <section className="fz-section fz-wrap" aria-labelledby="fz-steps-title">
        <h2 id="fz-steps-title" data-reveal="">Select. Pick. <em>Fuzzify.</em></h2>
        <ol className="fz-steps">{FUZZIFY_STEPS.map((step, index) => <li key={step.title} data-reveal="" style={delay(index * 90)}><span aria-hidden="true">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        <p className="fz-text fz-links"><Link href={FUZZIFY_BLOG_PATH}>Read the full Fuzzify walkthrough</Link><a href={FUZZIFY_DOCS} target="_blank" rel="noopener noreferrer">Open the user guide</a></p>
      </section>

      <section className="fz-section fz-wrap fz-split fz-split-top" aria-labelledby="fz-specs-title">
        <div data-reveal="">
          <h2 id="fz-specs-title">Before <em>you buy</em></h2>
          <ul className="fz-limits">
            <li>Long Fur takes about 3 to 4 times as long to render as Short Pile.</li>
            <li>Metallic, glass and emission materials respond differently once converted, so test them first.</li>
            <li>Yarn colors use the render UV map. Check models that have several UV maps.</li>
            <li>Rugs of 100,000 hair-curve loops or more skip loops outside the camera view, so those are missing from reflections and shadows.</li>
          </ul>
        </div>
        <dl className="fz-specs" data-reveal="" style={delay(120)}>{specs.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <section className="fz-section fz-wrap fz-split fz-split-top" id="faq" aria-labelledby="fz-faq-title">
        <h2 id="fz-faq-title" data-reveal="">Questions</h2>
        <div className="fz-faq" data-reveal="" style={delay(120)}>{FUZZIFY_FAQS.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="fz-buy aura-buy" id="buy" aria-labelledby="fz-buy-title">
        <div className="fz-wrap">
          <h2 id="fz-buy-title" data-reveal="">Go on, <em>make it soft</em></h2>
          <p className="fz-text">Fuzzify {FUZZIFY_VERSION} for Blender, with all six finishes. A one-time {price} purchase (regular price {formatPrice(FUZZIFY_EDITION.regularPrice)}) with 12 months of updates and support.</p>
          <ProductCheckout edition={FUZZIFY_EDITION.id} available={canBuy} environment={availability.environment} />
          <p className="fz-text fz-small">Questions: <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a> · <Link href="/shop">All products</Link></p>
        </div>
      </section>
    </main>
    <ShopFooter />
  </div>
}
