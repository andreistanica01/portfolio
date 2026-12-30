export const REEL_DIRECTOR_PATH = "/shop/reel-director"
export const REEL_CONTENT_UPDATED_AT = "2026-12-30"
export const REEL_IMAGE = "/images/reel-director/cover-2026-12.webp"
export const REEL_DESCRIPTION = "Reel Director is a Blender addon by Bevel Graphics for turning existing 3D scenes into Instagram Reels, TikTok videos, YouTube Shorts and portfolio breakdowns. It combines camera animation, object animation, clay renders, viewport styles and output tools in one panel."
export const SUPERHIVE_URL =
  "https://superhivemarket.com/products/reel-director-automate-instagram-tiktok-yt-shorts-"

// Direct-store prices; PayPal and product metadata use these server-side totals.
// price is what PayPal charges and follows Superhive's current price. regularPrice is Superhive's list price.
// When the Superhive sale ends, set price to the same value as regularPrice; pages then hide the crossed-out price.
export const REEL_EDITIONS = [
  {
    id: "standard",
    name: "Reel Director",
    label: "Standard",
    price: "13.59", regularPrice: "16.99",
    currency: "USD",
    description: "Your everyday toolkit for turning finished scenes into fresh content.",
    downloadEnv: "REEL_DIRECTOR_DOWNLOAD_URL",
    blobKeyEnv: "REEL_DIRECTOR_BLOB_KEY",
    filename: "reel-director.zip",
    features: [
      "32 camera movement presets",
      "17 object animations",
      "Clay, wireframe and glass breakdowns",
      "20+ viewport looks and MatCaps",
      "Reel formats, render presets and output tools",
    ],
  },
  {
    id: "pro",
    name: "Reel Director Pro",
    label: "Pro",
    price: "19.19", regularPrice: "23.99",
    currency: "USD",
    description: "The full toolkit, with more control over every shot and surface.",
    downloadEnv: "REEL_DIRECTOR_PRO_DOWNLOAD_URL",
    blobKeyEnv: "REEL_DIRECTOR_PRO_BLOB_KEY",
    filename: "reel-director-pro.zip",
    features: [
      "Everything in Standard",
      "36 total camera moves and camera filters",
      "Per-object Clay Studio and custom presets",
      "Wool Dynamics / Native Wool Style (Blender 5.2)",
      "Lattice Surface and compositor presets",
    ],
  },
] as const

export const AURA_EDITION = {
  id: "product-aura", name: "Product Aura", label: "Product Aura",
  price: "7.19", regularPrice: "8.99", currency: "USD", description: "Reactive scattering and ten included assets for Blender.",
  downloadEnv: "PRODUCT_AURA_DOWNLOAD_URL", blobKeyEnv: "PRODUCT_AURA_BLOB_KEY",
  filename: "product-aura-0.18.3.zip",
} as const
export const OBS_EDITION = {
  id: "blender-to-obs", name: "Blender to OBS", label: "Blender to OBS",
  price: "1.60", regularPrice: "2.00", currency: "USD", description: "Clean viewport capture from Blender to OBS Studio.",
  downloadEnv: "BLENDER_TO_OBS_DOWNLOAD_URL", blobKeyEnv: "BLENDER_TO_OBS_BLOB_KEY",
  filename: "blender-to-obs.zip",
} as const
export const LINEPLATE_EDITION = {
  id: "lineplate", name: "Lineplate", label: "Lineplate",
  price: "7.19", regularPrice: "8.99", currency: "USD", description: "Technical line illustrations from Blender models.",
  downloadEnv: "LINEPLATE_DOWNLOAD_URL", blobKeyEnv: "LINEPLATE_BLOB_KEY",
  filename: "lineplate-0.3.2.zip",
} as const
export const NEON_GARAGE_EDITION = {
  id: "neon-garage", name: "Neon Garage", label: "Neon Garage",
  price: "2.39", regularPrice: "2.99", currency: "USD", description: "Pre-lit automotive render environment for Blender.",
  downloadEnv: "NEON_GARAGE_DOWNLOAD_URL", blobKeyEnv: "NEON_GARAGE_BLOB_KEY",
  filename: "neon-garage.zip",
} as const
export const OCEAN_DRIVE_EDITION = {
  id: "ocean-drive", name: "Ocean Drive", label: "Ocean Drive",
  price: "15.99", regularPrice: "19.99", currency: "USD", description: "Miami Art Deco street scene for Blender, with a Christmas version.",
  downloadEnv: "OCEAN_DRIVE_DOWNLOAD_URL", blobKeyEnv: "OCEAN_DRIVE_BLOB_KEY",
  filename: "ocean-drive.zip",
} as const
export const FUZZIFY_EDITION = {
  id: "fuzzify", name: "Fuzzify", label: "Fuzzify",
  price: "8.80", regularPrice: "11.00", currency: "USD", description: "Rug, yarn and fur finishes for Blender models.",
  downloadEnv: "FUZZIFY_DOWNLOAD_URL", blobKeyEnv: "FUZZIFY_BLOB_KEY",
  filename: "fuzzify-0.5.0.zip",
} as const
export const SHOP_PRODUCTS = [...REEL_EDITIONS, AURA_EDITION, OBS_EDITION, LINEPLATE_EDITION, NEON_GARAGE_EDITION, OCEAN_DRIVE_EDITION, FUZZIFY_EDITION] as const
export type EditionId = (typeof SHOP_PRODUCTS)[number]["id"]
// Shared by request validation and signed sessions so a new product cannot be missed in one place.
export const EDITION_IDS = SHOP_PRODUCTS.map((edition) => edition.id) as [EditionId, ...EditionId[]]

// Where each product lives on this site and on Superhive, plus customer install notes after payment.
export const PRODUCT_LINKS: Record<EditionId, { path: string; superhive: string; install: string }> = {
  standard: { path: REEL_DIRECTOR_PATH, superhive: SUPERHIVE_URL, install: "Open Blender Preferences > Add-ons and choose Install from Disk. Select the ZIP, then enable Reel Director. Use Blender 4.2-5.2." },
  pro: { path: REEL_DIRECTOR_PATH, superhive: SUPERHIVE_URL, install: "Open Blender Preferences > Add-ons and choose Install from Disk. Select the ZIP, then enable Reel Director Pro. Use Blender 4.2-5.2; Wool Dynamics requires Blender 5.2." },
  "product-aura": { path: "/shop/product-aura", superhive: "https://superhivemarket.com/products/product-aura--reactive-product-scatter-for-blender", install: "Open Blender Preferences > Extensions and choose Install from Disk. Select the ZIP, enable Product Aura, then open N > Product Aura in the 3D View. Requires Blender 4.2 or newer." },
  "blender-to-obs": { path: "/shop/blender-to-obs", superhive: "https://superhivemarket.com/products/blender-to-obs", install: "On Windows, open Blender Preferences > Add-ons and choose Install from Disk, then enable Blender to OBS. Select Vulkan if needed, restart Blender, and close OBS normally once before first-time setup." },
  lineplate: { path: "/shop/lineplate", superhive: "https://superhivemarket.com/products/lineplate--technical-illustrations", install: "Open Blender Preferences > Get Extensions, use the upper-right menu and choose Install from Disk. Select the ZIP, then open N > Lineplate in the 3D Viewport. Requires Blender 5.1 or newer with Cycles and Freestyle." },
  "neon-garage": { path: "/shop/neon-garage", superhive: "https://superhivemarket.com/products/neon-garage", install: "Unzip the download and open the Neon Garage .blend file in Blender 4.0 or newer. Append or import your car, pick one of the six cameras and render with Cycles." },
  "ocean-drive": { path: "/shop/ocean-drive", superhive: "https://superhivemarket.com/products/-ocean-drive--miami-style-street-scene", install: "Unzip the download and open Ocean Drive or Ocean Drive Christmas in Blender 5.3 (5.2 also works). Pick the Day, Sunset or Night World in World Properties and render with Cycles." },
  fuzzify: { path: "/shop/fuzzify", superhive: "https://superhivemarket.com/products/fuzzify", install: "Open Blender Preferences > Get Extensions, use the upper-right menu and choose Install from Disk. Select the ZIP without unpacking it, then open N > Fuzzify in the 3D Viewport. Yarn finishes need Blender 4.2 or newer; fur needs Blender 5.2 or newer." },
}
export function getEdition(id: string) {
  return SHOP_PRODUCTS.find((edition) => edition.id === id)
}

export type PricedEdition = { price: string; regularPrice?: string }

export function isOnSale(edition: PricedEdition): edition is { price: string; regularPrice: string } {
  return edition.regularPrice !== undefined && Number(edition.regularPrice) > Number(edition.price)
}

/** Price for running text, such as "$7.19 (on sale from $8.99)". */
export function priceText(edition: PricedEdition) {
  return isOnSale(edition) ? `${formatPrice(edition.price)} (on sale from ${formatPrice(edition.regularPrice)})` : formatPrice(edition.price)
}

export function formatPrice(value: string) {
  return `$${Number(value).toFixed(Number(value) % 1 === 0 ? 0 : 2)}`
}

export const REEL_FAQS = [
  {
    question: "What is Reel Director?",
    answer: REEL_DESCRIPTION,
  },
  {
    question: "What is the difference between Standard and Pro?",
    answer: "Standard includes the complete content workflow, with 32 camera moves and 17 object animations. Pro includes everything in Standard, increases the camera library to 36 moves, and adds per-object Clay Studio, saved custom presets, camera filters, Wool Dynamics, Lattice Surface and compositor presets.",
  },
  {
    question: "Which Blender versions are supported?",
    answer: "The current releases support Blender 4.2 through 5.2 and work with Cycles and Eevee. Wool Dynamics (also called Native Wool Style) requires Blender 5.2. Its optional XPBD dynamics are experimental. Check the requirements of your chosen feature before purchasing.",
  },
  {
    question: "What does Wool Dynamics do in Reel Director Pro?",
    answer: "Wool Dynamics, also called Native Wool Style, creates wool-style fibers on selected mesh objects in Blender 5.2. Adjust fiber count, viewport percentage, length, thickness, irregularity, frizz, seed and color. Optional XPBD dynamics are experimental. Wool Dynamics is included in Pro, not Standard.",
  },
  {
    question: "Can I use Reel Director for architectural visualization?",
    answer: "Yes. Use camera moves for interior walkthrough-style shots, exterior reveals and product orbits, then create clay or wireframe breakdowns from the same scene. Both editions include format presets for vertical, square and landscape output. Reel Director prepares and renders content in Blender; it does not automatically publish videos to social platforms.",
  },
  {
    question: "Is this a subscription?",
    answer: "No. Each edition is a one-time purchase. It includes the addon and 12 months of product updates and support. Your purchased version does not expire when the support period ends.",
  },
  {
    question: "How do payment and delivery work?",
    answer: "Choose PayPal or Superhive. PayPal uses its hosted checkout: you approve payment on PayPal, then return here for a verified download of your chosen edition. Card availability depends on PayPal. Superhive handles its own checkout, account library and delivery. Keep your payment receipt for support or download recovery.",
  },
  {
    question: "Can I use the addon for client projects?",
    answer: "Yes. Reel Director is distributed under the GNU General Public License (GPL), and you can use it to create personal and commercial work. The addon license does not transfer ownership of your renders or client scenes to Bevel Graphics. Demo scenes and promotional artwork are not included unless explicitly listed in the download.",
  },
  {
    question: "How do I install it or get help?",
    answer: "Download the ZIP for your edition, open Blender Preferences, and use Install from Disk in the Add-ons section. Select the ZIP and enable Reel Director. For compatibility, installation or order help, email bevel.graphics1@gmail.com with your Blender version and, for purchase support, your PayPal receipt reference.",
  },
]
