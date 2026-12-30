import Image from "next/image"
import Link from "next/link"
import { CompareSlider } from "@/components/shop/compare-slider"
import { RegularPrice } from "@/components/shop/regular-price"
import { formatPrice } from "@/lib/shop/catalog"
import { FUZZIFY_IMAGE_ROOT } from "@/lib/shop/fuzzify"
import type { ShopTile } from "@/lib/shop/tiles"

function TilePrice({ tile }: { tile: ShopTile }) {
  return <span>{tile.from && "from "}{formatPrice(tile.edition.price)} <RegularPrice edition={tile.edition} /></span>
}

export function ToolTile({ tile, wide = false }: { tile: ShopTile; wide?: boolean }) {
  return (
    <Link href={tile.path} className={`s-tile s-zoom s-tool s-tool-${tile.id} ${wide ? "s-span-3" : "s-span-2"}`}>
      <span className="s-tool-image">
        <Image src={tile.image} alt="" width={1920} height={1080} sizes="(max-width: 820px) 100vw, 50vw" />
      </span>
      <span className="s-tool-copy">
        <span className="s-tool-text">
          <strong>{tile.name}</strong>
          <span>{tile.text}</span>
        </span>
        <span className="s-price"><TilePrice tile={tile} /></span>
      </span>
    </Link>
  )
}

// The newest add-on gets the large tile, with its before and after picture.
export function FuzzifyFeature({ tile }: { tile: ShopTile }) {
  return (
    <div className="s-tile s-feature">
      <CompareSlider
        width={1400} height={1319} initial={48} label="Compare the bakery model before and after Fuzzify"
        before={{ src: `${FUZZIFY_IMAGE_ROOT}kitchen-before.webp`, alt: "Bakery model in Blender before Fuzzify", label: "Before" }}
        after={{ src: `${FUZZIFY_IMAGE_ROOT}kitchen-after.webp`, alt: "The same bakery covered in yarn loops after Fuzzify", label: "After" }}
      />
      <div className="s-feature-copy">
        <div>
          <h3><Link href={tile.path}>{tile.name}</Link></h3>
          <p>{tile.text}</p>
        </div>
        <Link href={tile.path} className="s-btn s-btn-berry"><span>Get {tile.name}, <TilePrice tile={tile} /></span></Link>
      </div>
    </div>
  )
}
