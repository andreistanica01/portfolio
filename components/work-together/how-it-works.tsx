"use client"

import { useLocaleDictionary } from "@/components/locale-provider"

export function HowItWorks() {
  const { howItWorks } = useLocaleDictionary().workTogetherContent

  return (
    <section className="s-tile s-steps s-span-2">
      <h2>{howItWorks.title}</h2>
      <ol>
        {howItWorks.steps.map((step) => (
          <li key={step.number}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
