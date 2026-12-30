import { formatPrice, isOnSale, type PricedEdition } from "@/lib/shop/catalog"

/** The crossed-out regular price. Renders nothing when the edition is not on sale. */
export function RegularPrice({ edition }: { edition: PricedEdition }) {
  if (!isOnSale(edition)) return null
  return <s style={{ opacity: 0.65, fontWeight: 400 }}><span className="sr-only">Regular price </span>{formatPrice(edition.regularPrice)}</s>
}
