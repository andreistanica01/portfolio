export const OCEAN_PATH = "/shop/ocean-drive"
export const OCEAN_STORE = "https://superhivemarket.com/products/-ocean-drive--miami-style-street-scene"
export const OCEAN_UPDATED_AT = "2026-12-30"
export const OCEAN_IMAGE_ROOT = "/images/ocean-drive-v2/"
// Store thumbnail, the same image as the Superhive listing.
export const OCEAN_IMAGE = `${OCEAN_IMAGE_ROOT}thumbnail.webp`
export const OCEAN_DESCRIPTION = "Ocean Drive is a Miami Art Deco street scene for Blender by Bevel Graphics: 14 neon hotels, a full city behind them, Day, Sunset and Night lighting, adjustable wet roads and a separate Christmas version, ready to render in Cycles."

// The three Worlds in the file (Cycles renders).
export const OCEAN_MOODS = [
  { id: "sunset", label: "Sunset", alt: "Cream classic convertible in front of the Lido and Marea neon signs at sunset" },
  { id: "night", label: "Night", alt: "Ocean Drive at night with red, violet and yellow neon hotels reflected in puddles" },
  { id: "day", label: "Day", alt: "Ocean Drive by day with pastel hotels, palm trees and a cream convertible on the boulevard" },
] as const

export const OCEAN_BUILDINGS = [
  { file: "riverside-hotel", name: "Riverside", alt: "Riverside Hotel at night with golden neon columns and a dotted Art Deco facade" },
  { file: "lido", name: "Lido", alt: "Lido hotel at sunset with violet and green neon bands and a café terrace" },
  { file: "melrose", name: "Melrose", alt: "Melrose hotel by day with a pink stepped tower and white parasols" },
  { file: "coral", name: "Coral", alt: "Coral hotel at night with red neon fins and pink and cyan neon bands" },
  { file: "azure", name: "Azure", alt: "Azure hotel at night with a curved corner, blue neon and a wet crossing" },
  { file: "shell-pink", name: "Shell Pink", alt: "Shell Pink hotel by day seen from above, with the beach behind it" },
  { file: "cream", name: "Cream", alt: "White hotel with a flat roof terrace and glowing green neon bands at sunset, on a street corner" },
  { file: "solana", name: "Solana", alt: "Solana hotel at night with a pink neon rooftop sign, balconies and a lit bar at street level" },
] as const

export const OCEAN_CHRISTMAS = [
  { file: "christmas-arch", name: "Arch of lights", alt: "Merry Christmas arch of lights over the Ocean Drive boulevard at night, with stars above the road" },
  { file: "christmas-tree", name: "The big tree", alt: "Tall Christmas tree covered in lights beside the beach, with palms wrapped in lights" },
  { file: "christmas-snow", name: "Winter Level", alt: "Snow on the pavement in front of pink neon hotels, with a classic car and lit stars over the road" },
] as const

export const OCEAN_FAQS = [
  { question: "What exactly is in the download?", answer: "Two separate .blend scenes, Ocean Drive and Ocean Drive Christmas, with all textures packed. Each has the whole street: 14 hotels, 2 city blocks, the city behind them, 128 furnished hotel rooms, 50 lit shops, cafés and lobbies, 195 vehicles, palms and the beach." },
  { question: "Which Blender version and render engine do I need?", answer: "Use Blender 5.3, which the scenes are made in. Blender 5.2 also works. Older versions change the lighting or cannot open the files. Render in Cycles: EEVEE is fine for quick previews of the main file, but not for the Christmas file." },
  { question: "How do I switch between day, sunset and night?", answer: "Open World Properties and pick the World called Day, Sunset or Night. The sky, neon, windows, street lamps and headlights change together." },
  { question: "Can I make the road wet, or add snow?", answer: "Yes. Road Wetness goes from 0 to 100 in both files, and Puddle Seed changes the puddle layout in the main file. The Christmas file adds Winter Level, from 0 for no snow to 100 for deep winter. All of them are in World Properties under Custom Properties." },
  { question: "Is it game ready?", answer: "No. Ocean Drive is a high-poly scene made for renders and animation, not a real-time game asset with LODs. Each file is larger than 500 MB, so a computer with plenty of memory helps." },
  { question: "Can I change the buildings and neon colours?", answer: "Yes. Every building sits in its own collection, so you can hide, move or render it alone. Neon tubes and signs are emission materials you can recolour." },
  { question: "Were AI tools used?", answer: "Ocean Drive is designed and directed by Bevel Graphics. AI tools helped with the modelling and scene setup in version 2." },
  { question: "Can I use my renders commercially?", answer: "Yes. The scene is royalty free: use it in your own and client projects, edits and renders. Redistributing or reselling the scene files is not allowed." },
  { question: "How do payment and delivery work?", answer: "Pay with PayPal here for a direct ZIP download, or buy on Superhive. Keep your PayPal receipt for download recovery and support." },
]
