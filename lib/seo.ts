import { SITE_CONFIG } from "@/lib/content"
import type { BlogArticle, RelatedProduct } from "@/lib/blog-data"
import { getArticleMetadata, getLocalizedArticle } from "@/lib/blog-data"
import type { Locale } from "@/lib/i18n"
import type { Project } from "@/lib/projects"
import { getLocalizedProject, getProjectMetadata } from "@/lib/projects"
import { REEL_DIRECTOR_PATH } from "@/lib/shop/catalog"
import { AURA_PATH } from "@/lib/shop/product-aura"
import { LINEPLATE_PATH } from "@/lib/shop/lineplate"
import { FUZZIFY_PATH } from "@/lib/shop/fuzzify"
import { NEON_PATH } from "@/lib/shop/neon-garage"
import { OCEAN_PATH } from "@/lib/shop/ocean-drive"

// Product pages that blog articles can point to, with the schema entity each page declares.
export const RELATED_PRODUCTS: Record<RelatedProduct, { name: string; path: string; id: string; type?: "Product"; blurb: string; cta: string }> = {
  standard: { name: "Reel Director", path: REEL_DIRECTOR_PATH, id: `${REEL_DIRECTOR_PATH}#standard`, blurb: "Compare Standard and Pro, check Blender compatibility, and buy with PayPal or on Superhive.", cta: "Explore Reel Director features and editions" },
  pro: { name: "Reel Director Pro", path: REEL_DIRECTOR_PATH, id: `${REEL_DIRECTOR_PATH}#pro`, blurb: "Compare Standard and Pro, check Blender compatibility, and buy with PayPal or on Superhive.", cta: "Explore Reel Director features and editions" },
  "product-aura": { name: "Product Aura", path: AURA_PATH, id: `${AURA_PATH}#software`, blurb: "Explore reactive scattering, the ten included decorations, compatibility and purchase options.", cta: "Explore Product Aura for Blender" },
  "blender-to-obs": { name: "Blender to OBS", path: "/shop/blender-to-obs", id: "/shop/blender-to-obs#software", blurb: "See the visibility controls, editor sources, platform notes and purchase options.", cta: "Explore Blender to OBS" },
  lineplate: { name: "Lineplate", path: LINEPLATE_PATH, id: `${LINEPLATE_PATH}#software`, blurb: "See the bevel modes, batch camera export, output options and purchase options.", cta: "Explore Lineplate for Blender" },
  fuzzify: { name: "Fuzzify", path: FUZZIFY_PATH, id: `${FUZZIFY_PATH}#software`, blurb: "Compare the six finishes, check Blender compatibility, and buy with PayPal or on Superhive.", cta: "Explore Fuzzify for Blender" },
  "neon-garage": { name: "Neon Garage", path: NEON_PATH, id: `${NEON_PATH}#product`, type: "Product", blurb: "See all six camera angles, check what is included, and buy with PayPal or on Superhive.", cta: "Explore the Neon Garage scene" },
  "ocean-drive": { name: "Ocean Drive", path: OCEAN_PATH, id: `${OCEAN_PATH}#product`, type: "Product", blurb: "See the hotels, the three times of day and the Christmas version, and buy with PayPal or on Superhive.", cta: "Explore the Ocean Drive scene" },
}

export const getRelatedProducts = (article: BlogArticle) =>
  [article.relatedProduct ?? []].flat().map((id) => RELATED_PRODUCTS[id])

export const getAbsoluteUrl = (path = "/") =>
  new URL(path, SITE_CONFIG.siteUrl).toString()

export const ORGANIZATION_ID = getAbsoluteUrl("/#organization")
export const WEBSITE_ID = getAbsoluteUrl("/#website")

export const serializeJsonLd = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c")

const getLanguageTag = (locale: Locale) => (locale === "ro" ? "ro-RO" : "en")
export const getOpenGraphLocale = (locale: Locale) =>
  locale === "ro" ? "ro_RO" : "en_US"

export const getWebsiteJsonLd = ({
  locale,
  description,
}: {
  locale: Locale
  description: string
}) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.siteUrl,
  description,
  inLanguage: getLanguageTag(locale),
  publisher: { "@id": ORGANIZATION_ID },
})

export const getOrganizationJsonLd = ({
  locale,
  description,
}: {
  locale: Locale
  description: string
}) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.siteUrl,
  email: SITE_CONFIG.email,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SITE_CONFIG.email,
    url: getAbsoluteUrl("/work-together"),
  },
  logo: getAbsoluteUrl("/apple-icon.png"),
  description,
  areaServed: "Worldwide",
  knowsAbout: [
    ...(locale === "ro"
      ? [
          "Vizualizare arhitecturala",
          "Vizualizare de interior",
          "Vizualizare de exterior",
          "Planuri 3D",
          "Vizualizare office",
          "Vizualizare hospitality",
        ]
      : [
          "Architectural visualization",
          "Interior visualization",
          "Exterior visualization",
          "3D floor plans",
          "Office visualization",
          "Hospitality visualization",
          "Blender",
          "Blender addons",
          "Blender scenes",
          "3D content creation",
        ]),
  ],
  sameAs: [SITE_CONFIG.social.instagram, SITE_CONFIG.social.behance, SITE_CONFIG.social.superhive, "https://bevelgraphics.gumroad.com"],
})

export const getBreadcrumbJsonLd = (
  items: Array<{ name: string; path: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: getAbsoluteUrl(item.path),
  })),
})

export const getCollectionPageJsonLd = ({
  name,
  description,
  path,
  itemPaths,
  locale,
}: {
  name: string
  description: string
  path: string
  itemPaths: string[]
  locale: Locale
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${getAbsoluteUrl(path)}#webpage`,
  name,
  description,
  url: getAbsoluteUrl(path),
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: getLanguageTag(locale),
  mainEntity: {
    "@type": "ItemList",
    itemListElement: itemPaths.map((itemPath, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: getAbsoluteUrl(itemPath),
    })),
  },
})

export const getBlogArticleJsonLd = (
  article: BlogArticle,
  locale: Locale = "en",
) => {
  const localizedArticle = getLocalizedArticle(article, locale)
  const metadata = getArticleMetadata(article, locale)
  const articleUrl = getAbsoluteUrl(`/blog/${article.slug}`)
  const relatedProducts = getRelatedProducts(article)
  const faqs = localizedArticle.content.flatMap((section) =>
    section.type === "faq" ? section.faqs ?? [] : [],
  )

  const articleNode = {
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: localizedArticle.title,
    description: metadata.description,
    url: articleUrl,
    image: [getAbsoluteUrl(localizedArticle.image)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: articleUrl,
    articleSection: article.category,
    keywords: localizedArticle.keywords,
    about: relatedProducts.length ? relatedProducts.map((product) => ({
      "@type": product.type ?? "SoftwareApplication",
      "@id": getAbsoluteUrl(product.id),
      name: product.name,
      url: getAbsoluteUrl(product.path),
    })) : localizedArticle.keywords?.slice(0, 6).map((name) => ({
      "@type": "Thing",
      name,
    })),
    isAccessibleForFree: true,
    inLanguage: getLanguageTag(locale),
    author: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_CONFIG.name,
      url: getAbsoluteUrl("/#about"),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: getAbsoluteUrl("/apple-icon.png"),
      },
    },
  }

  const faqNode = faqs.length
    ? {
        "@type": "FAQPage",
        "@id": `${articleUrl}#faq`,
        url: articleUrl,
        inLanguage: getLanguageTag(locale),
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null

  return {
    "@context": "https://schema.org",
    "@graph": faqNode ? [articleNode, faqNode] : [articleNode],
  }
}

/** The architectural visualization services that /work-together takes inquiries for. */
export const getServicesJsonLd = (
  services: Array<{ title: string; description: string; features: string[] }>,
) => {
  const url = getAbsoluteUrl("/work-together")
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Architectural visualization",
    serviceType: "Architectural visualization",
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Architectural visualization services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          serviceType: service.features,
          provider: { "@id": ORGANIZATION_ID },
        },
      })),
    },
  }
}

export const getProjectJsonLd = (
  project: Project,
  locale: Locale = "en",
) => {
  const localizedProject = getLocalizedProject(project, locale)
  const metadata = getProjectMetadata(project, locale)

  return ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": getAbsoluteUrl(`/project/${project.slug}#project`),
  name: localizedProject.title,
  description: metadata.description,
  url: getAbsoluteUrl(`/project/${project.slug}`),
  image: localizedProject.images.map((image) => ({
    "@type": "ImageObject",
    contentUrl: getAbsoluteUrl(image.image),
    name: `${localizedProject.title}: ${image.label}`,
    caption: image.alt ?? image.label,
    creditText: SITE_CONFIG.name,
    copyrightNotice: SITE_CONFIG.name,
    creator: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_CONFIG.name },
  })),
  dateCreated: localizedProject.year,
  genre: localizedProject.type,
  keywords: [
    ...localizedProject.tools,
    localizedProject.type,
  ],
  inLanguage: getLanguageTag(locale),
  creator: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_CONFIG.name,
  },
  publisher: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
  },
})
}
