"use client"

import { useEffect } from "react"

// Scroll and pointer effects for the product pages (styles in app/shop/motion.css).
// [data-reveal] rises in when it enters the viewport, [data-tilt] flattens from 14° as it
// scrolls up, [data-words] lights word by word, [data-magnetic] leans toward the pointer.
// Nothing is hidden until this runs, and reduced motion shows everything at rest.
export function MotionEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".mx-root")
    if (!root) return
    const reveals = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
    const wordGroups = Array.from(root.querySelectorAll<HTMLElement>("[data-words]"))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals.forEach((element) => element.classList.add("is-in"))
      return
    }

    root.classList.add("mx-ready")
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-in")
        observer.unobserve(entry.target)
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
    reveals.forEach((element) => observer.observe(element))

    const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"))
    const clamp = (value: number) => Math.min(1, Math.max(0, value))
    let frame = 0
    const update = () => {
      frame = 0
      const height = window.innerHeight
      for (const element of tilts) {
        const progress = clamp((height - element.getBoundingClientRect().top) / (height * 0.8))
        element.style.setProperty("--mx-tilt", `${((1 - progress) * 14).toFixed(2)}deg`)
      }
      for (const group of wordGroups) {
        const progress = clamp((height * 0.88 - group.getBoundingClientRect().top) / (height * 0.5))
        const words = group.querySelectorAll(".mx-word")
        const lit = Math.round(progress * words.length)
        words.forEach((word, index) => word.classList.toggle("is-lit", index < lit))
      }
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)

    const cleanups: (() => void)[] = []
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      for (const element of root.querySelectorAll<HTMLElement>("[data-magnetic]")) {
        const move = (event: PointerEvent) => {
          const box = element.getBoundingClientRect()
          const x = event.clientX - (box.left + box.width / 2)
          const y = event.clientY - (box.top + box.height / 2)
          element.style.transform = `translate(${(x * 0.16).toFixed(1)}px, ${(y * 0.26).toFixed(1)}px)`
        }
        const leave = () => { element.style.transform = "" }
        element.addEventListener("pointermove", move)
        element.addEventListener("pointerleave", leave)
        cleanups.push(() => { element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", leave) })
      }
    }

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frame) window.cancelAnimationFrame(frame)
      cleanups.forEach((cleanup) => cleanup())
      root.classList.remove("mx-ready")
    }
  }, [])
  return null
}

// A large statement that lights up word by word on scroll; the last word fills with the page accent.
export function LightWords({ text, accent }: { text: string; accent: string }) {
  return <p className="mx-statement" data-words="" data-reveal="">
    {text.split(" ").map((word, index) => <span key={index} className="mx-word">{word} </span>)}
    <span className="mx-word mx-word-accent">{accent}</span>
  </p>
}
