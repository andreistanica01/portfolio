import type { Metadata } from "next"
import { HomePageClient } from "@/components/home/home-page-client"
import { SITE_CONFIG } from "@/lib/content"
import { getRequestLocale } from "@/lib/i18n"
import { getDictionary } from "@/lib/locale-dictionary"
import { PROJECTS } from "@/lib/projects"
import { getCollectionPageJsonLd, getOpenGraphLocale, serializeJsonLd } from "@/lib/seo"

const homeTitle = `${SITE_CONFIG.name} | Architectural Renders & Blender Addons`
const homeDescription =
  "Photorealistic interior and exterior renders and 3D floor plans for architects and real estate, plus addons and ready-to-render scenes for Blender artists."

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const isRomanian = locale === "ro"

  return {
    title: {
      absolute: isRomanian
        ? `${SITE_CONFIG.name} | Portofoliu Vizualizare Arhitecturala`
        : homeTitle,
    },
    description: isRomanian
      ? "Portofoliu de vizualizare arhitecturala cu vile de lux, interioare rezidentiale, vizualizare office, randari hospitality si imagini fotorealiste pentru prezentari de design si real estate."
      : homeDescription,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      locale: getOpenGraphLocale(locale),
      title: isRomanian
        ? `${SITE_CONFIG.name} | Portofoliu Vizualizare Arhitecturala`
        : homeTitle,
      description: isRomanian
        ? "Exploreaza proiecte de vizualizare arhitecturala pentru vile de lux, interioare rezidentiale, office, hospitality si imagini fotorealiste de prezentare."
        : homeDescription,
      url: SITE_CONFIG.siteUrl,
      images: [
        {
          url: "/images/Project_Images/elegantvilla1.webp",
          alt: isRomanian
            ? "Imagine hero din portofoliul Bevel Graphics de vizualizare arhitecturala"
            : "Bevel Graphics architectural visualization portfolio hero image",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isRomanian
        ? `${SITE_CONFIG.name} | Portofoliu Vizualizare Arhitecturala`
        : homeTitle,
      description: isRomanian
        ? "Exploreaza proiecte de vizualizare arhitecturala pentru vile de lux, interioare rezidentiale, office, hospitality si imagini fotorealiste de prezentare."
        : homeDescription,
      images: ["/images/Project_Images/elegantvilla1.webp"],
    },
  }
}

export default async function HomePage() {
  const locale = await getRequestLocale()
  const { siteConfig } = getDictionary(locale)
  const isRomanian = locale === "ro"
  const portfolioJsonLd = getCollectionPageJsonLd({
    name: isRomanian
      ? `${SITE_CONFIG.name} Portofoliu`
      : `${SITE_CONFIG.name} Portfolio`,
    description: siteConfig.description,
    path: "/",
    itemPaths: PROJECTS.map((project) => `/project/${project.slug}`),
    locale,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(portfolioJsonLd) }}
      />
      <HomePageClient />
    </>
  )
}
