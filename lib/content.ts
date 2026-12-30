// =============================================================================
// SITE CONTENT - All translatable text content
// =============================================================================

export const SITE_CONFIG = {
  name: "Bevel Graphics",
  siteUrl: "https://bevelgraphics.com",
  email: "bevel.graphics1@gmail.com",
  tagline: "Architectural Visualization Studio",
  description: "Bevel Graphics is an architectural visualization studio that also makes Blender addons and ready-to-render scenes. The studio creates photorealistic interior renders, exterior renders and 3D floor plans for homes, offices, cafes and real estate.",
  copyright: "2026 All rights reserved",
  termsLabel: "Purchase terms",
  supportLabel: "Email support",
  social: {
    instagram: "https://www.instagram.com/bevel.graphics/",
    behance: "https://www.artstation.com/bevelgraphics",
    superhive: "https://superhivemarket.com/creators/bevelgraphics",
  },
}

export const NAV_LINKS = {
  home: "Home",
  work: "Studio",
  services: "Services",
  blog: "Journal",
  shop: "Tools",
  about: "About",
  contact: "Contact",
  workTogether: "Start a project",
  menu: "Menu",
}

export const HERO_CONTENT = {
  title: "Renders for architects. Tools for Blender artists.",
  studio: {
    title: "Studio",
    text: "Interior, exterior and floor plan visualization",
    button: "See the renders",
    image: "/images/Project_Images/glassvilla1.webp",
    imageAlt: "Two-storey glass and stone villa at dusk, rendered by Bevel Graphics",
  },
  tools: {
    title: "Tools",
    text: "Add-ons and ready scenes for Blender",
    button: "Visit the shop",
  },
}

export const HOME_CONTENT = {
  work: "Studio work",
  showAll: "Show all {count} projects",
  tools: "Tools for your own scenes",
  allTools: "All {count} tools and scenes",
  journal: "Journal",
  allArticles: "All articles",
}

export const SERVICES_SECTION = {
  title: "Services",
  subtitle: "What I offer",
  items: [
    {
      id: "interior",
      title: "Interior Visualization",
      description: "Photorealistic interior renders that bring your spaces to life. From residential to commercial, I create detailed visualizations with accurate lighting, materials, and atmosphere.",
      features: ["Residential Interiors", "Commercial Spaces", "Lighting Studies"],
    },
    {
      id: "exterior",
      title: "Exterior Visualization",
      description: "Professional exterior architectural renders showcasing your building designs. Day, sunset, and night scenes with realistic landscaping and environmental context.",
      features: ["Building Facades", "Day/Night Renders", "Aerial Views"],
    },
    {
      id: "floorplans",
      title: "3D Floor Plans",
      description: "Clear, elegant 3D floor plans that help clients understand spatial layouts. Perfect for real estate marketing and architectural presentations.",
      features: ["Furnished Plans", "Top-Down Views", "Marketing Ready"],
    },
  ],
}

export const ABOUT_SECTION = {
  title: "One artist, both sides of the screen",
  bio: "I render architecture from blueprints, and I build Blender add-ons and ready-made scenes for other artists. Interiors, exteriors and hard-surface models, with precise proportions and clean topology.",
  skills: {
    modeling: {
      title: "Modeling",
      items: ["Blender", "AutoCAD"],
    },
    rendering: {
      title: "Rendering",
      items: ["Blender Cycles", "Unreal Engine", "D5 Render", "Twinmotion"],
    },
    postProduction: {
      title: "Post Production",
      items: ["Photoshop", "DaVinci Resolve", "Affinity"],
    },
  },
}

export const CONTACT_SECTION = {
  title: "Have a space to show?",
  subtitle: "Send your plans and I will reply with a quote and timeline within 24 hours.",
  cta: "Start a project",
}

export const FOOTER_CONTENT = {
  copyright: SITE_CONFIG.copyright,
  socialLinks: {
    instagram: "Instagram",
    behance: "ArtStation",
  },
}

// =============================================================================
// WORK TOGETHER PAGE CONTENT
// =============================================================================

export const WORK_TOGETHER_CONTENT = {
  hero: {
    title: "Work Together",
    subtitle: "Let's bring your architectural vision to life",
  },
  howItWorks: {
    title: "How It Works",
    steps: [
      {
        number: "01",
        title: "Initial Contact",
        description: "Send your project details through the inquiry form so I can understand your needs and prepare a quote.",
      },
      {
        number: "02",
        title: "Quote & Timeline",
        description: "Within max 24 hours, I review your files and send a quote with an estimated timeline.",
      },
      {
        number: "03",
        title: "Production",
        description: "After approval, I start production and share progress updates at key stages.",
      },
      {
        number: "04",
        title: "Delivery",
        description: "Final renders are delivered in your preferred format, with revisions to refine the result.",
      },
    ],
  },
  whatToPrepare: {
    title: "What to Prepare",
    description: "Having these materials ready will help me provide an accurate quote and start production faster:",
    items: [
      {
        title: "Floor Plans & Blueprints",
        description: "Hand-drawn plans, simple sketches, or reference layouts with basic measurements are enough to get started.",
      },
      {
        title: "Reference Images",
        description: "Mood boards, inspiration images, or examples of the style you're looking for",
      },
      {
        title: "Material Specifications",
        description: "Information about finishes, colors, textures, and any specific products to include",
      },
      {
        title: "Camera Angles",
        description: "Marked floor plans or descriptions of the views you need rendered",
      },
    ],
  },
  formSection: {
    title: "Project Inquiry",
    description: "Tell me about your project. All fields marked with * are required.",
  },
  privacyNote: "Your information is kept confidential and will only be used to discuss your project.",
}

// =============================================================================
// BLOG SECTION CONTENT
// =============================================================================

export const BLOG_CONTENT = {
  hero: {
    title: "3D Visualization Guides",
    subtitle: "Blender workflows, Reel Director guides, and architectural visualization insights from Bevel Graphics.",
  },
  categories: {
    all: "All Articles",
    workflow: "Workflow",
    "interior visualization": "Interior Visualization",
    "3D floor plans": "3D Floor Plans",
    "client guide": "Client Guide",
    "AI workflow": "AI Workflow",
    lighting: "Lighting",
  },
  cta: {
    title: "Ready to Start Your Project?",
    description: "Let's discuss how I can help bring your architectural vision to life with stunning 3D visualizations.",
    button: "Work Together",
  },
  readMore: "Read Article",
  readTime: "min read",
  featured: "Featured",
}
