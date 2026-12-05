import { NEON_GARAGE_ARTICLE } from "@/lib/neon-garage-article"

export const NEON_PATH = "/shop/neon-garage"
export const NEON_STORE = "https://superhivemarket.com/products/neon-garage"
export const NEON_BLOG_PATH = `/blog/${NEON_GARAGE_ARTICLE.slug}`
export const NEON_UPDATED_AT = "2026-12-05"
export const NEON_IMAGE_ROOT = "/images/neon-garage/"
export const NEON_IMAGE = `${NEON_IMAGE_ROOT}cover.webp`
export const NEON_DESCRIPTION = "Neon Garage is a pre-lit automotive render environment for Blender by Bevel Graphics: neon strips, area lights, editable materials and six ready camera angles. Drop in your car and render with Cycles."

// The six preset cameras, rendered in Cycles (1920 × 1080).
export const NEON_CAMERAS = [
  { file: "camera-01", label: "Rear", alt: "Rear view of a yellow sports car centred between violet neon strips and roller-shutter walls" },
  { file: "camera-02", label: "Front", alt: "Front view of the car under two overhead light panels, with violet neon on both sides" },
  { file: "camera-03", label: "Front three-quarter", alt: "Front three-quarter view of the car beneath a long fluorescent ceiling light" },
  { file: "camera-04", label: "Wheel detail", alt: "Close-up of the rear wheel and wing of a sports car in the Neon Garage scene" },
  { file: "camera-05", label: "Rear three-quarter", alt: "Three-quarter rear view of a yellow sports car with strip-light reflections on the body" },
  { file: "camera-06", label: "Wide", alt: "Wide view of the Neon Garage with the car small in the frame and a long fluorescent ceiling light" },
] as const

export const NEON_FAQS = [
  { question: "Is the car included?", answer: "No. Neon Garage is the environment: garage geometry, lighting, materials and cameras. The Porsche in the preview renders is by Lionsharp Studios and is shown for demonstration only. Bring your own car, motorcycle or hero object." },
  { question: "Which Blender version and render engine do I need?", answer: "Neon Garage is built for Blender 4.0 and newer; the Superhive listing covers Blender 4.0 to 5.3. The scene is set up and optimised for Cycles." },
  { question: "Can I change the neon colour and materials?", answer: "Yes. Colours, materials and lighting are editable in Blender, with organised collections and clean material setups, so you can match a brand or set a different mood." },
  { question: "How many cameras are included?", answer: "Six preset camera angles, ready to render: rear, front, both three-quarter views, a wheel detail and a wide shot. Place your model, make minor adjustments if needed and render." },
  { question: "Can I use my renders commercially?", answer: "Yes. Neon Garage is licensed royalty-free for your personal and commercial renders, such as portfolio work, client presentations and social media visuals. The license included with the download governs its use." },
  { question: "How do payment and delivery work?", answer: "Pay with PayPal here for a direct ZIP download, or buy on Superhive. Each purchase includes 12 months of updates and support. Keep your PayPal receipt for download recovery." },
]
