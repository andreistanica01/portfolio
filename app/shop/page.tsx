import type { Metadata } from "next"
import { ShopGrid } from "@/components/shop/shop-grid"
import { SHOP_TILES } from "@/lib/shop/tiles"
import { getAbsoluteUrl, getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/seo"

const title = "Blender Addons & Scenes: Line Art, Capture, Scattering & Animation"
const description = "Blender addons by Bevel Graphics: Fuzzify rugs and fur, Lineplate line art, Blender to OBS viewport capture, Product Aura scattering, Reel Director animation, plus the Neon Garage and Ocean Drive render scenes. Buy with PayPal or on Superhive."
export const metadata: Metadata = {
  title: { absolute: `${title} | Bevel Graphics` }, description,
  alternates: { canonical: "/shop" },
  openGraph: { title, description, url: "/shop", type: "website", images: ["/images/product-aura/product-aura.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/product-aura/product-aura.webp"] },
}

export default function ShopPage() {
  return (
    <main className="s-pad">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org", "@graph": [
          { "@type": "CollectionPage", "@id": getAbsoluteUrl("/shop#webpage"), url: getAbsoluteUrl("/shop"), name: title, description,
            mainEntity: { "@type": "ItemList", itemListElement: SHOP_TILES.map((tile, index) => ({ "@type": "ListItem", position: index + 1, name: tile.name, url: getAbsoluteUrl(tile.path) })) } },
          getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }]),
        ],
      }) }} />
      <div className="s-page-head">
        <h1>Blender <span className="s-nowrap">add-ons</span> and scenes</h1>
        <p>Made for the scenes you want to create next. Pay with PayPal or buy on Superhive.</p>
      </div>
      <ShopGrid />
    </main>
  )
}
