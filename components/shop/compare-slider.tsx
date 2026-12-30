"use client"

import Image from "next/image"
import { useState, type CSSProperties } from "react"
import "./compare-slider.css"

type Side = { src: string; alt: string; label: string }

// Before/after comparison. The native range input keeps it usable by mouse, touch and keyboard.
export function CompareSlider({ before, after, width, height, label, priority = false, initial = 50 }: { before: Side; after: Side; width: number; height: number; label: string; priority?: boolean; initial?: number }) {
  const [value, setValue] = useState(initial)
  return <div className="cs" style={{ "--cs": `${value}%`, aspectRatio: `${width} / ${height}` } as CSSProperties}>
    <div className="cs-pane cs-after"><Image src={after.src} alt={after.alt} width={width} height={height} priority={priority} sizes="(max-width: 1000px) 100vw, 1100px" /></div>
    <div className="cs-pane cs-before"><Image src={before.src} alt={before.alt} width={width} height={height} priority={priority} sizes="(max-width: 1000px) 100vw, 1100px" /></div>
    <span className="cs-tag cs-tag-before" aria-hidden="true">{before.label}</span>
    <span className="cs-tag cs-tag-after" aria-hidden="true">{after.label}</span>
    <input type="range" min={0} max={100} value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label={label} aria-valuetext={`${value}% ${before.label}`} />
    <span className="cs-line" aria-hidden="true"><i>‹ ›</i></span>
  </div>
}
