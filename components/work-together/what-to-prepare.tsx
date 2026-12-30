"use client"

import { useLocaleDictionary } from "@/components/locale-provider"

export function WhatToPrepare() {
  const { whatToPrepare } = useLocaleDictionary().workTogetherContent

  return (
    <section className="s-section">
      <h2 className="s-h2">{whatToPrepare.title}</h2>
      <div className="s-tile s-prepare">
        <p>{whatToPrepare.description}</p>
        <dl>
          {whatToPrepare.items.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
