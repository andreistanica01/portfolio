import type { Metadata } from "next"
import { HowItWorks } from "@/components/work-together/how-it-works"
import { WhatToPrepare } from "@/components/work-together/what-to-prepare"
import { FAQBlock } from "@/components/blog/faq-block"
import { ProjectForm } from "@/components/work-together/project-form"
import { SITE_CONFIG } from "@/lib/content"
import { getRequestLocale } from "@/lib/i18n"
import { getDictionary } from "@/lib/locale-dictionary"
import { WORK_TOGETHER_FAQS } from "@/lib/work-together-faqs"
import { getBreadcrumbJsonLd, getOpenGraphLocale, getServicesJsonLd, serializeJsonLd } from "@/lib/seo"

const quoteTitle = "Get an Architectural Render Quote"
const quoteDescription =
  "Request a quote for interior renders, exterior renders or 3D floor plans. Send a plan or a simple sketch and get a price and timeline within 24 hours."

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const isRomanian = locale === "ro"

  return {
    title: isRomanian ? "Colaborare" : quoteTitle,
    description: isRomanian
      ? "Porneste proiectul tau de vizualizare arhitecturala si cere o oferta pentru interioare rezidentiale, exterioare de lux, vizualizare office, randari hospitality si imagini de prezentare."
      : quoteDescription,
    alternates: {
      canonical: "/work-together",
    },
    openGraph: {
      locale: getOpenGraphLocale(locale),
      title: isRomanian
        ? "Colaborare | Bevel Graphics"
        : `${quoteTitle} | Bevel Graphics`,
      description: isRomanian
        ? "Cere o oferta pentru servicii de vizualizare arhitecturala, inclusiv interioare rezidentiale, exterioare de lux, office, hospitality si imagini fotorealiste de prezentare."
        : quoteDescription,
      url: `${SITE_CONFIG.siteUrl}/work-together`,
      images: [
        {
          url: "/images/Project_Images/greenmarble1.webp",
          alt: isRomanian
            ? "Pagina Bevel Graphics pentru cereri de proiect"
            : "Bevel Graphics architectural visualization inquiry page",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isRomanian
        ? "Colaborare | Bevel Graphics"
        : `${quoteTitle} | Bevel Graphics`,
      description: isRomanian
        ? "Cere o oferta pentru servicii de vizualizare arhitecturala, inclusiv interioare rezidentiale, exterioare de lux, office, hospitality si imagini fotorealiste de prezentare."
        : quoteDescription,
      images: ["/images/Project_Images/greenmarble1.webp"],
    },
  }
}

export default async function WorkTogetherPage() {
  const locale = await getRequestLocale()
  const { workTogetherContent, servicesSection } = getDictionary(locale)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getServicesJsonLd(servicesSection.items),
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.siteUrl}/work-together#faq`,
        mainEntity: WORK_TOGETHER_FAQS.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
      getBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: quoteTitle, path: "/work-together" }]),
    ],
  }

  return (
    <main className="s-pad">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <div className="s-page-head">
        <h1>{workTogetherContent.hero.title}</h1>
        <p>{workTogetherContent.hero.subtitle}</p>
      </div>

      <div className="s-grid s-quote">
        <section id="inquiry" className="s-tile s-form s-span-4">
          <h2 className="s-h2">{workTogetherContent.formSection.title}</h2>
          <p className="s-muted">{workTogetherContent.formSection.description}</p>
          <ProjectForm />
        </section>
        <HowItWorks />
      </div>

      <WhatToPrepare />
      <section id="faq" className="s-section s-faq">
        <FAQBlock faqs={WORK_TOGETHER_FAQS} />
      </section>
    </main>
  )
}
