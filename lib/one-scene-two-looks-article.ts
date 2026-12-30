import type { BlogArticle } from "@/lib/blog-data"
import { FUZZIFY_EDITION, LINEPLATE_EDITION, formatPrice } from "@/lib/shop/catalog"
import { FUZZIFY_BLOG_PATH, FUZZIFY_IMAGE_ROOT, FUZZIFY_PATH, FUZZIFY_STORE, FUZZIFY_VERSION } from "@/lib/shop/fuzzify"
import { LINEPLATE_BLOG_PATH, LINEPLATE_IMAGE_ROOT, LINEPLATE_PATH, LINEPLATE_STORE, LINEPLATE_VERSION } from "@/lib/shop/lineplate"

const linePrice = formatPrice(LINEPLATE_EDITION.price)
const fuzzPrice = formatPrice(FUZZIFY_EDITION.price)
const img = (name: string) => `/images/one-scene-two-looks/${name}.webp`

export const ONE_SCENE_TWO_LOOKS_ARTICLE: BlogArticle = {
  slug: "blender-line-art-and-fluffy-yarn-from-one-scene",
  title: "One Blender Scene, Two Looks: Clean Line Art and Fluffy Yarn",
  metaTitle: "Blender Line Art and Fluffy Yarn From One Scene",
  metaDescription: "Turn one Blender scene into technical line art with Lineplate and fluffy yarn or fur with Fuzzify. Compare both addons, the workflow, versions and prices.",
  excerpt: "We took one finished kitchen scene and rendered it twice: as a black-and-white technical drawing and as a room made of yarn. No remodeling and no new lighting. Here is how both looks work, and which one fits your project.",
  keywords: ["Blender line art addon", "Blender fluffy addon", "Blender stylized render", "Blender yarn effect", "Blender technical illustration", "Lineplate", "Fuzzify", "Blender non-photorealistic rendering", "Bevel Graphics"],
  category: "workflow", readTime: 6, publishedAt: "2026-12-30", featured: false,
  relatedProduct: ["lineplate", "fuzzify"], image: img("cover"),
  imageAlt: "One Blender kitchen scene split in half: black-and-white line art made with Lineplate on the left, fluffy yarn made with Fuzzify on the right",
  content: [
    { type: "heading", content: "Can one Blender scene give you two different styles?" },
    { type: "paragraph", content: "Yes. With a finished Blender scene, Lineplate renders it as clean black-and-white line art, and Fuzzify covers it in yarn, rug pile or fur in its own colors. Both are Blender addons by Bevel Graphics, and neither one overwrites your original materials. Use Lineplate when the picture has to explain something, and Fuzzify when it has to feel soft." },
    { type: "gallery", images: [
      { src: img("scene-original"), alt: "Original Blender render of a cozy kitchen diorama with wooden beams, a table, chairs and pastries", caption: "The original scene." },
      { src: img("scene-line-art"), alt: "The same Blender kitchen as black line art on a white page, made with Lineplate", caption: "Lineplate: outlines, creases and bevels." },
      { src: img("scene-yarn"), alt: "The same Blender kitchen with walls, beams and furniture covered in yarn loops, made with Fuzzify", caption: "Fuzzify: yarn in the original colors." },
    ] },
    { type: "paragraph", content: "All three pictures show the same model from the same angle. The scene is \"Cozy Kitchen\" by Nicole Morena, known from the Blender 3.5 splash screen. It has 1,052 objects, so it is a fair test for both addons." },
    { type: "heading", content: "Lineplate and Fuzzify compared" },
    { type: "table", caption: "Lineplate and Fuzzify side by side", rows: [
      ["", "Lineplate", "Fuzzify"],
      ["Look", "White surfaces with crisp outlines, or lines only", "Rug pile, yarn loops or fur"],
      ["Color", "One line color of your choice", "Your model's own colors, or a new strand color"],
      ["Best for", "Manuals, instruction sheets, product documents", "Toys, characters, cozy rooms, social clips"],
      ["Result", "Still PNG images with DPI data", "A finish inside your scene, for stills and animation"],
      ["Renders with", "Cycles and Freestyle", "Cycles or EEVEE"],
      ["Blender version", "5.2 recommended", "4.2 or newer, 5.2 or newer for fur"],
      ["Price in our shop", `${linePrice} one-time`, `${fuzzPrice} one-time`],
    ] },
    { type: "heading", content: "Look one: line art with Lineplate" },
    { type: "paragraph", content: "Lineplate reads the shape of your model and draws its contours, creases and bevels. Materials and lighting don't matter, so there is nothing to set up first. That makes it a good fit for assembly steps, spare-part sheets and any page that will be printed in black and white." },
    { type: "list", items: [
      "Press N in the 3D Viewport and open the Lineplate tab.",
      "Choose what to draw: selected objects, visible objects or one collection.",
      "Set the line width, the line color and how bevels are drawn. Center line is the classic manual look.",
      "Pick a white page, a transparent background or lines only.",
      "Click Quick Preview, then export one PNG or every scene camera in one batch.",
    ] },
    { type: "image", src: `${LINEPLATE_IMAGE_ROOT}line-weight.webp`, alt: "Lineplate line styles in Blender: fine 1 pixel lines, bold 4.5 pixel lines and blue lines on the same furniture", caption: "Line width and color change the character of the drawing. The model stays the same." },
    { type: "paragraph", content: "Because only geometry becomes lines, a printed label or a painted seam won't show up. Model that detail, or mark an edge by hand with Mark Line." },
    { type: "heading", content: "Look two: yarn and fur with Fuzzify" },
    { type: "paragraph", content: "Fuzzify does the opposite. It keeps your colors and patterns and changes how the surface feels. You choose from six finishes: Short Pile, Shag, Chunky Loops, Short Fur, Long Fur and Rug Shader. Auto Yarn Size then measures the scene, so a cup and a wall get yarn that belongs together." },
    { type: "list", items: [
      "Press N in the 3D Viewport and open the Fuzzify tab.",
      "Click the close-up picture and choose a finish. Short Pile is the safest first pick.",
      "Click Apply to Selected for a few objects, or Apply to Scene for everything that renders.",
      "Switch to Rendered view, zoom in and adjust the yarn. Changes show up right away.",
      "Click Restore All whenever you want the original materials back.",
    ] },
    { type: "image", src: `${FUZZIFY_IMAGE_ROOT}strand-color.webp`, alt: "The same fuzzy stand mixer in Blender in pink, mint and butter yellow, recolored with Fuzzify Strand Color", caption: "Strand Color changes the yarn. The material underneath stays as it was." },
    { type: "paragraph", content: "Fuzzify also follows rigged and animated characters, and the two fur finishes can be combed with Blender's own sculpt brushes. Fine print and thin logos can get lost in long yarn, so use Rug Shader when text has to stay readable." },
    { type: "heading", content: "What changes up close" },
    { type: "image", src: img("detail"), alt: "Close-up of a Blender kitchen: Lineplate line art of a table and chairs on the left, Fuzzify yarn on the counter and shelves on the right", caption: "Left: every edge is a line. Right: every surface is a texture you can almost touch." },
    { type: "paragraph", content: "Line art removes color and light and keeps the construction. You can count the chair legs and see how the shelf is built. Yarn keeps color and light and softens the construction, so hard corners turn round and the room starts to look handmade." },
    { type: "heading", content: "Which one should you use?" },
    { type: "list", items: [
      "Assembly manual, spec sheet or patent-style figure: Lineplate.",
      "Printable coloring page: Lineplate, with a white background.",
      "Plush toy, mascot or soft character: Fuzzify, with Short Fur or Short Pile.",
      "Rug, cushion or upholstery in an interior: Fuzzify, applied to the object or only some faces.",
      "Product launch: both. Fuzzify for the post that stops people scrolling, Lineplate for the instructions in the box.",
      "Portfolio breakdown: both. Show the line art first, then the finished or fuzzy render from the same camera.",
    ] },
    { type: "heading", content: "How to use both on the same scene" },
    { type: "list", items: [
      "Save the finished scene with its original materials.",
      "Place one camera and keep it for both looks, so the pictures line up.",
      "Export the line art first. Lineplate works on a temporary copy, so your scene is ready for the next step.",
      "Apply Fuzzify and render the soft version from the same camera, at the same image size.",
      "Need another drawing later? Click Restore All first. Yarn is made of real loops, and you want Lineplate to trace the model instead of the pile.",
    ] },
    { type: "paragraph", content: "With matching frames you can build a split image like our cover, a before-and-after slider, or a short clip that wipes from drawing to yarn." },
    { type: "faq", faqs: [
      { question: "How do I turn a Blender scene into line art?", answer: "You can set up Freestyle or Grease Pencil Line Art by hand, or use Lineplate. Lineplate renders the model with white surfaces and traced outlines, and exports PNG images sized in pixels or millimeters." },
      { question: "How do I make a whole Blender scene look fluffy?", answer: "Open Fuzzify in the 3D Viewport sidebar, choose a finish and click Apply to Scene. It covers every supported object that renders, keeps the original colors, and picks one yarn size for the whole scene." },
      { question: "Will either addon change my original scene?", answer: "Lineplate renders a temporary copy and leaves your objects, materials and cameras untouched. Fuzzify adds its finish to your objects using copies of your materials, and Restore All puts the originals back." },
      { question: "Which Blender version do I need for both?", answer: `Blender 5.2 or newer runs everything in both addons, including fur. Lineplate ${LINEPLATE_VERSION} also runs in Blender 5.1. In Fuzzify ${FUZZIFY_VERSION}, the yarn finishes and Rug Shader work from Blender 4.2.` },
      { question: "Can Lineplate or Fuzzify make animations?", answer: "Fuzzify can: its finishes follow armatures, shape keys and moving modifiers in playback and in the final render. Lineplate exports still PNG images, one per camera." },
      { question: "How much do Lineplate and Fuzzify cost?", answer: `In the Bevel Graphics shop, Lineplate is ${linePrice} and Fuzzify is ${fuzzPrice}. Both are one-time purchases, sold separately, with PayPal on bevelgraphics.com. They are also sold on Superhive, where prices can differ during a sale.` },
    ] },
    { type: "heading", content: "Get the addons" },
    { type: "links", links: [
      { label: "Lineplate: features and checkout", url: LINEPLATE_PATH },
      { label: "Fuzzify: features and checkout", url: FUZZIFY_PATH },
      { label: "Lineplate on Superhive", url: LINEPLATE_STORE },
      { label: "Fuzzify on Superhive", url: FUZZIFY_STORE },
      { label: "Guide: line art for assembly manuals with Lineplate", url: LINEPLATE_BLOG_PATH },
      { label: "Guide: all six Fuzzify finishes, grooming and large scenes", url: FUZZIFY_BLOG_PATH },
    ] },
  ],
}
