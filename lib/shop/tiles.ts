import { AURA_EDITION, FUZZIFY_EDITION, LINEPLATE_EDITION, NEON_GARAGE_EDITION, OBS_EDITION, OCEAN_DRIVE_EDITION, REEL_DIRECTOR_PATH, REEL_EDITIONS, REEL_IMAGE, formatPrice } from "@/lib/shop/catalog"
import { FUZZIFY_IMAGE, FUZZIFY_PATH } from "@/lib/shop/fuzzify"
import { LINEPLATE_IMAGE, LINEPLATE_PATH } from "@/lib/shop/lineplate"
import { NEON_IMAGE, NEON_PATH } from "@/lib/shop/neon-garage"
import { OBS_IMAGE, OBS_PATH } from "@/lib/shop/blender-to-obs"
import { OCEAN_IMAGE, OCEAN_PATH } from "@/lib/shop/ocean-drive"
import { AURA_IMAGE_ROOT, AURA_PATH } from "@/lib/shop/product-aura"

export type ShopTile = {
  id: string
  kind: "addon" | "scene"
  name: string
  path: string
  image: string
  text: string
  price: string
}

// Every product as a store tile, in shop order. Tile colors live in app/site.css (.s-tool-<id>).
export const SHOP_TILES: ShopTile[] = [
  { id: "fuzzify", kind: "addon", name: "Fuzzify", path: FUZZIFY_PATH, image: FUZZIFY_IMAGE, price: formatPrice(FUZZIFY_EDITION.price), text: "Cover any model in rug pile, yarn loops or fur and keep its colors. Whole scenes in one click, and fully reversible." },
  { id: "lineplate", kind: "addon", name: "Lineplate", path: LINEPLATE_PATH, image: LINEPLATE_IMAGE, price: formatPrice(LINEPLATE_EDITION.price), text: "Turn models into clean line art for manuals and product docs. Batch camera export and transparent PNGs." },
  { id: "reel-director", kind: "addon", name: "Reel Director", path: REEL_DIRECTOR_PATH, image: REEL_IMAGE, price: `from ${formatPrice(REEL_EDITIONS[0].price)}`, text: "Camera moves, clay renders and surface tools for reels and breakdowns." },
  { id: "blender-to-obs", kind: "addon", name: "Blender to OBS", path: OBS_PATH, image: OBS_IMAGE, price: formatPrice(OBS_EDITION.price), text: "Clean viewport capture in OBS Studio while your tools stay visible to you." },
  { id: "product-aura", kind: "addon", name: "Product Aura", path: AURA_PATH, image: `${AURA_IMAGE_ROOT}product-aura.webp`, price: formatPrice(AURA_EDITION.price), text: "Reactive scattering around your hero product, with ten included assets." },
  { id: "ocean-drive", kind: "scene", name: "Ocean Drive", path: OCEAN_PATH, image: OCEAN_IMAGE, price: formatPrice(OCEAN_DRIVE_EDITION.price), text: "Art Deco hotels, custom neon and palm-lined streets, with sunset and night setups." },
  { id: "neon-garage", kind: "scene", name: "Neon Garage", path: NEON_PATH, image: NEON_IMAGE, price: formatPrice(NEON_GARAGE_EDITION.price), text: "A pre-lit garage with six camera angles. Drop in your car and render with Cycles." },
]
