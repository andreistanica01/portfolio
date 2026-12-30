"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, LoaderCircle, LockKeyhole, ShoppingBag } from "lucide-react"
import { RegularPrice } from "@/components/shop/regular-price"
import { formatPrice, getEdition, PRODUCT_LINKS, type EditionId } from "@/lib/shop/catalog"

type Props = {
  edition: EditionId
  available: boolean
  environment: "sandbox" | "live"
  // Optional extra stores (for example Gumroad) shown under the Superhive option.
  extraStores?: readonly { name: string; url: string }[]
}

// Two ways to buy every addon: direct PayPal checkout with a verified download, or the Superhive listing.
export function ProductCheckout({ edition, available, environment, extraStores = [] }: Props) {
  const product = getEdition(edition)!
  const superhive = PRODUCT_LINKS[edition].superhive
  const [accepted, setAccepted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function checkout() {
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/shop/paypal", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ edition, acceptedTerms: accepted }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Checkout could not start.")
      const url = new URL(data.approvalUrl)
      if (url.protocol !== "https:" || !["www.paypal.com", "www.sandbox.paypal.com"].includes(url.hostname)) throw new Error("Invalid checkout address.")
      window.location.assign(url.href)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please try again.")
      setBusy(false)
    }
  }

  return <div className="buy-options">
    <section className="buy-option" aria-labelledby={`${edition}-paypal`}>
      <p className="store-kicker"><LockKeyhole size={14} /> Direct from Bevel Graphics</p>
      <h3 id={`${edition}-paypal`}>Pay with PayPal</h3>
      <p className="buy-price"><strong>{formatPrice(product.price)}</strong> <RegularPrice edition={product} /> USD / one-time</p>
      {available ? <>
        {environment === "sandbox" && <p className="buy-note">Test checkout. No real payment will be taken.</p>}
        <label className="buy-terms"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} disabled={busy} /> <span>I agree to the <Link href="/shop/terms">purchase terms</Link> and request immediate digital delivery.</span></label>
        <button className="aura-button" disabled={!accepted || busy} onClick={checkout}>{busy ? <><LoaderCircle size={18} className="rd-spin" /> Opening PayPal...</> : <>Pay {formatPrice(product.price)} with PayPal</>}</button>
        <p className="buy-note">Verified download right after payment. Card availability depends on PayPal.</p>
      </> : <p className="buy-note">Direct PayPal checkout is temporarily unavailable. Use Superhive, or email <a href="mailto:bevel.graphics1@gmail.com">bevel.graphics1@gmail.com</a> to buy directly.</p>}
      {error && <p className="buy-error" role="alert">{error}</p>}
    </section>
    <section className="buy-option" aria-labelledby={`${edition}-superhive`}>
      <p className="store-kicker"><ShoppingBag size={14} /> Marketplace</p>
      <h3 id={`${edition}-superhive`}>Buy on Superhive</h3>
      <p className="buy-note">Use your Superhive account, library and checkout. The listing shows its current price, any sale and seat options.</p>
      <div className="aura-actions">
        <a className="aura-button aura-secondary" href={superhive} target="_blank" rel="noopener noreferrer">Open Superhive listing <ArrowUpRight size={18} /></a>
        {extraStores.map((store) => <a key={store.name} className="aura-link" href={store.url} target="_blank" rel="noopener noreferrer">Or buy on {store.name} <ArrowUpRight size={16} /></a>)}
      </div>
    </section>
  </div>
}
