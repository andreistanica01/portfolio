export const OCEAN_PATH = "/shop/ocean-drive"
export const OCEAN_STORE = "https://superhivemarket.com/products/-ocean-drive--miami-style-street-scene"
export const OCEAN_UPDATED_AT = "2026-12-30"
export const OCEAN_IMAGE_ROOT = "/images/ocean-drive/"
// Store thumbnail, the same image as the Superhive listing.
export const OCEAN_IMAGE = "/images/ocean-drive-v2/thumbnail.webp"
export const OCEAN_DESCRIPTION = "Ocean Drive is a Miami Vice City street scene for Blender by Bevel Graphics: hand-modeled Art Deco buildings, custom neon and exterior lighting, sunset and night setups, ready to render in Cycles."

// The same street under four lights (Cycles, 1920 × 1080).
export const OCEAN_MOODS = [
  { id: "sunset", label: "Sunset", alt: "Ocean Drive at sunset: Art Deco hotels with warm neon along a wide street under a pink and violet sky" },
  { id: "dusk", label: "Dusk", alt: "The same Ocean Drive street at dusk, with lit windows, purple and green neon and palm trees" },
  { id: "night", label: "Night", alt: "Ocean Drive at night seen from above, with red, purple and yellow neon on the Art Deco facades" },
  { id: "day", label: "Day", alt: "Aerial daytime view of Ocean Drive with pastel Art Deco buildings, palm trees, the beach and the sea" },
] as const

// Close-ups of the hand-modeled buildings, rendered at night.
export const OCEAN_BUILDINGS = [
  { file: "building-01", alt: "Night view of a maroon Art Deco building with vertical red neon beside a building wrapped in lilac neon bands" },
  { file: "building-02", alt: "Closer view of the red-neon building and its neighbour with stacked purple neon bands" },
  { file: "building-03", alt: "Art Deco hotel with a dotted facade and golden neon between purple and blue lit buildings" },
  { file: "building-04", alt: "Corner building lit in blue and violet with a rooftop terrace and green parasols" },
  { file: "building-05", alt: "White Streamline Moderne building with a curved neon fin and purple neon bands" },
  { file: "building-06", alt: "Five-storey hotel with green-lit windows and a neon sign above the entrance" },
  { file: "building-07", alt: "Tall tower with warm lit windows next to a building with red and white neon" },
  { file: "building-08", alt: "Warm lit tower and a lower building with red and white neon details on a night street" },
] as const

export const OCEAN_FAQS = [
  { question: "What exactly is in the download?", answer: "A Blender scene of an Ocean Drive–style street: fully modeled Art Deco buildings, custom neon signs and exterior lighting, palm trees and the street itself, with sunset and night environment setups and colour choices matched to the Miami atmosphere." },
  { question: "Which Blender version and render engine do I need?", answer: "The scene was built in Blender 4.5 and is set up for Cycles. The Superhive listing covers Blender 4.0 to 5.0. Open it in the same or a newer Blender version for the best result." },
  { question: "Is it game ready?", answer: "No. Ocean Drive is a high-poly scene made for renders and animation, not a real-time game asset with LODs." },
  { question: "Can I change the buildings and neon colours?", answer: "Yes. The hierarchy uses mirror, array and bevel modifiers, so you can resize, repeat and rework the buildings, and every neon and light colour stays editable." },
  { question: "Can I use my renders commercially?", answer: "Yes. The scene is royalty free: use it in your own and client projects, edits and renders. Redistributing or reselling the raw scene files is not allowed." },
  { question: "How do payment and delivery work?", answer: "Pay with PayPal here for a direct ZIP download, or buy on Superhive. Keep your PayPal receipt for download recovery and support." },
]
