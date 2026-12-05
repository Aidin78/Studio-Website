"use client"

import Lenis from "lenis"
import { useEffect } from "react"

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      anchors: { duration: 1.6 },
      autoRaf: true,
      stopInertiaOnNavigate: true,
    })
    window.__lenis = lenis

    return () => {
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [])

  return null
}
