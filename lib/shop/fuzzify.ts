export const FUZZIFY_PATH = "/shop/fuzzify"
export const FUZZIFY_BLOG_PATH = "/blog/fuzzify-blender-fluffy-rug-yarn-fur-addon"
export const FUZZIFY_UPDATED_AT = "2026-12-30"
export const FUZZIFY_VERSION = "0.5.0"
export const FUZZIFY_IMAGE_ROOT = "/images/fuzzify/"
export const FUZZIFY_IMAGE = `${FUZZIFY_IMAGE_ROOT}cover-before-after.webp`
export const FUZZIFY_STORE = "https://superhivemarket.com/products/fuzzify"
export const FUZZIFY_DOCS = "https://bevel-graphics.pages.dev/fuzzify/docs/"
export const FUZZIFY_TOUR = "https://bevel-graphics.pages.dev/fuzzify/"
export const FUZZIFY_DESCRIPTION = "Fuzzify is a Blender addon by Bevel Graphics that covers existing 3D models in short-pile rug, yarn loops or fur while keeping their original colors and patterns. It works on one object, selected faces, a rigged character or a whole scene, and Restore puts the original materials back."

export const FUZZIFY_FINISHES = [
  { id: "short-pile", name: "Short Pile", kind: "Yarn", needs: "Blender 4.2+", text: "Dense, low loops. The default, and a good first choice for almost anything.", alt: "Close-up of Fuzzify Short Pile: dense, low teal yarn loops" },
  { id: "shag", name: "Shag", kind: "Yarn", needs: "Blender 4.2+", text: "Long, thin yarn swept in one direction.", alt: "Close-up of Fuzzify Shag: long, thin red yarn swept in one direction" },
  { id: "chunky-loops", name: "Chunky Loops", kind: "Two-ply yarn", needs: "Blender 4.2+", text: "Thick two-ply yarn in low, round loops.", alt: "Close-up of Fuzzify Chunky Loops: thick two-ply orange yarn" },
  { id: "short-fur", name: "Short Fur", kind: "Fur", needs: "Blender 5.2+", text: "A dense, short coat you can comb. Dynamics are optional.", alt: "Close-up of Fuzzify Short Fur: a dense, short peach coat" },
  { id: "long-fur", name: "Long Fur", kind: "Fur", needs: "Blender 5.2+", text: "A long, wavy coat you can comb. Dynamics are optional.", alt: "Close-up of Fuzzify Long Fur: long, wavy red strands" },
  { id: "rug-shader", name: "Rug Shader", kind: "Material", needs: "Blender 4.2+", text: "Bump, sheen and dark gaps between tufts, with no added geometry. Best for logos and small print.", alt: "Close-up of Fuzzify Rug Shader: green tufts made with bump and sheen" },
] as const

export const FUZZIFY_STEPS = [
  { title: "Select", text: "One mesh, a few, a character's rig or some faces in Edit Mode. Press N and open the Fuzzify tab." },
  { title: "Pick a finish", text: "Click the close-up picture and choose one of the six finishes. Yarn size is set for you." },
  { title: "Apply", text: "Click Apply to Selected, or Apply to Scene for everything that renders. Then adjust it live." },
] as const

export const FUZZIFY_FAQS = [
  { question: "What is Fuzzify?", answer: FUZZIFY_DESCRIPTION },
  { question: "Which Blender version do I need?", answer: `Short Pile, Shag, Chunky Loops and Rug Shader need Blender 4.2 or newer. Short Fur, Long Fur and XPBD dynamics need Blender 5.2 or newer. Version ${FUZZIFY_VERSION} was tested in Blender 4.2, 4.5, 5.2 and 5.3.` },
  { question: "Does it work in both Cycles and EEVEE?", answer: "Yes. In EEVEE, Fuzzify switches the scene's curve shape to Strip so yarn renders at its real width, and puts your setting back when you remove the last hair-curve finish." },
  { question: "Will it change my original materials?", answer: "No. Fuzzify works on its own copies. Restore Selected or Restore All removes the finish and puts the originals back. Use Restore All before you disable or uninstall the addon." },
  { question: "Can I use it on rigged and animated characters?", answer: "Yes. Rugs and fur follow armatures, other moving modifiers and animated shape keys, in playback and in the render. You can select only the armature and apply the finish to the meshes it moves." },
  { question: "Will it keep logos and small text readable?", answer: "Try Rug Shader first, then Short Fur or Short Pile. Shag, Chunky Loops and Long Fur keep large shapes but hide thin strokes and small text." },
  { question: "Can I export the result to other software?", answer: "The yarn finishes can be set to Mesh Loops and exported with modifiers applied. That creates a lot of triangles, and Blender's procedural shading may need baking." },
  { question: "How do payment and delivery work?", answer: "Pay with PayPal here for a direct ZIP download, or buy on Superhive. Fuzzify is a one-time purchase and includes 12 months of updates and support. Keep your PayPal receipt for download recovery." },
] as const
