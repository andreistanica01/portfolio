"use client"

import { useState } from "react"
import { FuzzifyFeature, ToolTile } from "@/components/shop/tool-tiles"
import { SHOP_TILES } from "@/lib/shop/tiles"

const filters = [
  { id: "all", label: `All ${SHOP_TILES.length}` },
  { id: "addon", label: "Add-ons" },
  { id: "scene", label: "Scenes" },
] as const

export function ShopGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all")
  const [feature, ...tiles] = SHOP_TILES
  const shown = tiles.filter((tile) => filter === "all" || tile.kind === filter)
  return (
    <>
      <div className="s-filters" role="group" aria-label="Filter products">
        {filters.map((item) => (
          <button key={item.id} type="button" className="s-pill" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>
        ))}
      </div>
      <div className="s-stack">
        {filter !== "scene" && <FuzzifyFeature tile={feature} />}
        <div className="s-grid">{shown.map((tile) => <ToolTile key={tile.id} tile={tile} wide />)}</div>
      </div>
    </>
  )
}
