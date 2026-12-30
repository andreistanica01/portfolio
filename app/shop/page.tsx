import type { Metadata } from "next"
import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { RegularPrice } from "@/components/shop/regular-price"
import { AURA_EDITION, FUZZIFY_EDITION, LINEPLATE_EDITION, NEON_GARAGE_EDITION, OBS_EDITION, OCEAN_DRIVE_EDITION, REEL_DIRECTOR_PATH, REEL_EDITIONS, REEL_IMAGE, formatPrice } from "@/lib/shop/catalog"
import { FUZZIFY_IMAGE, FUZZIFY_PATH } from "@/lib/shop/fuzzify"
import { NEON_IMAGE, NEON_PATH } from "@/lib/shop/neon-garage"
import { OCEAN_IMAGE, OCEAN_PATH } from "@/lib/shop/ocean-drive"
import { AURA_PATH, AURA_IMAGE_ROOT } from "@/lib/shop/product-aura"
import { LINEPLATE_PATH, LINEPLATE_IMAGE } from "@/lib/shop/lineplate"
import { getAbsoluteUrl, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"
import "./store.css"

const title = "Blender Addons & Scenes: Line Art, Capture, Scattering & Animation"
const description = "Blender addons by Bevel Graphics: Fuzzify rugs and fur, Lineplate line art, Blender to OBS viewport capture, Product Aura scattering, Reel Director animation, plus the Neon Garage and Ocean Drive render scenes. Buy with PayPal or on Superhive."
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  alternates: { canonical: "/shop" },
  openGraph: { title, description, url: "/shop", type: "website", images: ["/images/product-aura/product-aura.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/product-aura/product-aura.webp"] },
}

export default function ShopPage() {
  const products = [
    { name: "Fuzzify", path: FUZZIFY_PATH, image: FUZZIFY_IMAGE, tag: "New / Rug, yarn & fur", text: "Cover any model in rug pile, yarn loops or fur and keep its colors. Whole scenes in one click, and fully reversible.", editions: [FUZZIFY_EDITION], stores: "PayPal or Superhive" },
    { name: "Lineplate", path: LINEPLATE_PATH, image: LINEPLATE_IMAGE, tag: "New / Technical illustration", text: "Turn Blender models into clean line art for manuals and product docs. Automatic bevel lines, batch camera export and transparent PNGs.", editions: [LINEPLATE_EDITION], stores: "PayPal or Superhive" },
    { name: "Ocean Drive", path: OCEAN_PATH, image: OCEAN_IMAGE, tag: "New / Miami street scene", text: "Fourteen neon Art Deco hotels with a whole city behind them. Day, sunset and night, wet roads and a Christmas version, ready for Cycles.", editions: [OCEAN_DRIVE_EDITION], stores: "PayPal or Superhive" },
    { name: "Reel Director", path: REEL_DIRECTOR_PATH, image: REEL_IMAGE, tag: "Animation & scene breakdowns", text: "Turn finished Blender scenes into new content with camera moves, clay renders and creative surface tools.", editions: REEL_EDITIONS, stores: "PayPal or Superhive" },
    { name: "Blender to OBS", path: "/shop/blender-to-obs", image: "/images/blender-to-obs/cover.webp", tag: "Clean viewport capture", text: "Keep your working tools while controlling the audience view. Capture your viewport and separate Blender editors in OBS.", editions: [OBS_EDITION], stores: "PayPal or Superhive" },
    { name: "Neon Garage", path: NEON_PATH, image: NEON_IMAGE, tag: "Automotive render environment", text: "A pre-lit garage with neon strips, editable materials and six camera angles. Drop in your car and render with Cycles.", editions: [NEON_GARAGE_EDITION], stores: "PayPal or Superhive" },
    { name: "Product Aura", path: AURA_PATH, image: `${AURA_IMAGE_ROOT}product-aura.webp`, tag: "Reactive scattering", text: "Build a world around your hero. Live decoration layouts, two asset slots, and ten included ingredients.", editions: [AURA_EDITION], stores: "PayPal, Superhive or Gumroad" },
  ]
  return <div className="store-page">
    <ShopNavigation />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
      "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", "@id": getAbsoluteUrl("/shop#webpage"), url: getAbsoluteUrl("/shop"), name: title, description,
          mainEntity: { "@type": "ItemList", itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: getAbsoluteUrl(product.path) })) } },
        getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }]),
      ],
    }) }} />
    <main className="store-container store-index">
      <p className="store-kicker">Bevel Graphics / Creator tools</p>
      <h1>Blender addons.</h1>
      <p className="store-intro">Made for the scenes you want to create next. Pay with PayPal or buy on Superhive.</p>
      <div className="store-products">
        {products.map((product, index) => <article key={product.path} className="store-product">
          <Link href={product.path} className="store-product-image" aria-label={`Explore ${product.name}`}>
            <Image src={product.image} alt={`${product.name} Blender addon by Bevel Graphics`} width={1920} height={1080} priority={index === 0} sizes="(max-width: 700px) 100vw, 50vw" />
          </Link>
          <div className="store-product-copy">
            <p className="store-kicker">{product.tag}</p>
            <h2><Link href={product.path}>{product.name}<ArrowUpRight size={25} /></Link></h2>
            <p>{product.text}</p>
            <span>{product.editions.map((edition) => <Fragment key={edition.id}>{product.editions.length > 1 && `${edition.label} `}{formatPrice(edition.price)} <RegularPrice edition={edition} /> / </Fragment>)}{product.stores}</span>
          </div>
        </article>)}
      </div>
    </main>
    <ShopFooter />
  </div>
}
