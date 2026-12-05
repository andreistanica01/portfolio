export const LINEPLATE_PATH = "/shop/lineplate"
export const LINEPLATE_BLOG_PATH = "/blog/lineplate-blender-technical-illustration-addon"
export const LINEPLATE_UPDATED_AT = "2026-12-02"
export const LINEPLATE_VERSION = "0.3.2"
export const LINEPLATE_IMAGE_ROOT = "/images/lineplate/"
export const LINEPLATE_IMAGE = `${LINEPLATE_IMAGE_ROOT}cover.webp`
export const LINEPLATE_STORE = "https://superhivemarket.com/products/lineplate--technical-illustrations"
export const LINEPLATE_DESCRIPTION = "Lineplate is a Blender addon by Bevel Graphics that renders 3D models as clean technical line illustrations: white surfaces with crisp outlines, or the lines alone on a transparent PNG, for assembly manuals, instruction sheets and product documentation."

export const LINEPLATE_FEATURES = [
  "Automatic contours, creases, bevels and rounded details from geometry",
  "Bevels drawn as a center line, both edges, sharp or off",
  "Mark Line / Clear Line for edges automatic detection misses",
  "Line width in output pixels and any line color",
  "White, transparent background or lines-only PNG output",
  "Auto isometric framing or your own scene cameras",
  "Batch export of every scene camera with a JSON manifest",
  "Custom pixels or print size in millimeters with DPI metadata",
  "Standard, High and Ultra quality presets with Quick Preview",
  "GPU rendering when available, with automatic CPU fallback",
  "Non-destructive: renders a temporary copy of your scene",
] as const

export const LINEPLATE_STEPS = [
  "Install the ZIP in Blender through Edit > Preferences > Get Extensions > Install from Disk, then open N > Lineplate in the 3D Viewport.",
  "Choose Selected objects, Visible objects or Collection, and exclude floors or staging objects you do not want in the drawing.",
  "Set Contour, Line Color and the Bevels mode. Pick Auto isometric or a Scene camera, and a White, Transparent background or Lines only output.",
  "Set the image size in pixels or millimeters at your print DPI, then click Quick Preview to check framing and linework.",
  "Export one PNG, or choose All scene cameras to export every prepared view in one batch.",
] as const

export const LINEPLATE_FAQS = [
  { question: "What is Lineplate?", answer: LINEPLATE_DESCRIPTION },
  { question: "Which Blender version do I need?", answer: `Lineplate ${LINEPLATE_VERSION} is a Blender extension that requires Blender 5.1 or newer with Cycles and Freestyle available. Rendering uses your GPU when one is available (OptiX, CUDA, HIP, oneAPI or Metal) and falls back to the CPU. Freestyle line tracing always runs on the CPU.` },
  { question: "Does it export SVG or vector files?", answer: "No. Lineplate exports still PNG images with DPI metadata, not SVG or editable vector paths. Set enough pixels for the final placed size, or use Print size (mm) with your chosen DPI, and keep the Blender scene as your editable source." },
  { question: "Which details become lines?", answer: "Linework comes from geometry: contours, sharp creases and supported details such as bevels and rounded features. Texture-only labels, material color boundaries and bump-map details do not automatically become lines. If an edge is missing, select it in Edit Mode and use Mark Line." },
  { question: "Does it create the complete manual?", answer: "No. Lineplate creates the illustrations. You prepare the models, arrange each assembly step and choose the views, then add arrows, part numbers, instructions and page layout in your document application." },
  { question: "Will it change my scene?", answer: "No. Lineplate renders a temporary copy. Your objects, modifiers, materials and cameras stay untouched. Blender's shared Render Result can be replaced, so save any existing render you need first." },
  { question: "Where can I buy Lineplate?", answer: "Buy Lineplate directly from Bevel Graphics with PayPal for a verified download on this site, or through Superhive. Each purchase includes the extension ZIP and the HTML user guide. Lineplate is licensed under the GNU GPL." },
] as const
