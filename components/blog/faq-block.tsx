"use client"

import { ChevronDown } from "lucide-react"
import { useLocaleDictionary } from "@/components/locale-provider"

interface FAQ {
  question: string
  answer: string
}

interface FAQBlockProps {
  faqs: FAQ[]
}

export function FAQBlock({ faqs }: FAQBlockProps) {
  const { faqHeading } = useLocaleDictionary()

  return (
    <div className="my-10 rounded-2xl bg-background overflow-hidden">
      <div className="px-6 pt-6 pb-2">
        <h3 className="font-display text-2xl font-bold">
          {faqHeading}
        </h3>
      </div>
      <div className="px-6">
        {faqs.map((faq, index) => (
          <details key={index} className="group border-b border-border last:border-b-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span><ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-4 leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}
