import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ShopNavigation, ShopFooter } from "@/components/shop/shop-navigation"
import { AURA_EDITION, LINEPLATE_EDITION, NEON_GARAGE_EDITION, OBS_EDITION, REEL_DIRECTOR_PATH, REEL_EDITIONS, formatPrice } from "@/lib/shop/catalog"
import { NEON_IMAGE, NEON_PATH } from "@/lib/shop/neon-garage"
import { AURA_PATH, AURA_IMAGE_ROOT } from "@/lib/shop/product-aura"
import { LINEPLATE_PATH, LINEPLATE_IMAGE } from "@/lib/shop/lineplate"
import { getAbsoluteUrl, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"
import "./store.css"

const title = "Blender Addons: Line Art, Capture, Scattering & Animation"
const description = "Blender addons by Bevel Graphics: Lineplate line art, Blender to OBS viewport capture, Product Aura scattering and Reel Director animation. Buy with PayPal or on Superhive."
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  alternates: { canonical: "/shop" },
  openGraph: { title, description, url: "/shop", type: "website", images: ["/images/product-aura/product-aura.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/product-aura/product-aura.webp"] },
}

export default function ShopPage() {
  const products = [
    { name: "Lineplate", path: LINEPLATE_PATH, image: LINEPLATE_IMAGE, tag: "New / Technical illustration", text: "Turn Blender models into clean line art for manuals and product docs. Automatic bevel lines, batch camera export and transparent PNGs.", detail: `${formatPrice(LINEPLATE_EDITION.price)} / PayPal or Superhive` },
    { name: "Blender to OBS", path: "/shop/blender-to-obs", image: "/images/blender-to-obs/cover.webp", tag: "Clean viewport capture", text: "Keep your working tools while controlling the audience view. Capture your viewport and separate Blender editors in OBS.", detail: `${formatPrice(OBS_EDITION.price)} / PayPal or Superhive` },
    { name: "Product Aura", path: AURA_PATH, image: `${AURA_IMAGE_ROOT}product-aura.webp`, tag: "Reactive scattering", text: "Build a world around your hero. Live decoration layouts, two asset slots, and ten included ingredients.", detail: `${formatPrice(AURA_EDITION.price)} / PayPal, Superhive or Gumroad` },
    { name: "Reel Director", path: REEL_DIRECTOR_PATH, image: "/images/secondary/reel-director-thumbnail.webp", tag: "Animation & scene breakdowns", text: "Turn finished Blender scenes into new content with camera moves, clay renders and creative surface tools.", detail: `Standard ${formatPrice(REEL_EDITIONS[0].price)} / Pro ${formatPrice(REEL_EDITIONS[1].price)} / PayPal or Superhive` },
    { name: "Neon Garage", path: NEON_PATH, image: NEON_IMAGE, tag: "Automotive render environment", text: "A pre-lit garage with neon strips, editable materials and six camera angles. Drop in your car and render with Cycles.", detail: `${formatPrice(NEON_GARAGE_EDITION.price)} / PayPal or Superhive` },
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
            <span>{product.detail}</span>
          </div>
        </article>)}
      </div>
    </main>
    <ShopFooter />
  </div>
}
