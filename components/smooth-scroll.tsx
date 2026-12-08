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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reducedMotion.matches) return

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      autoRaf: true,
      stopInertiaOnNavigate: true,
    })
    window.__lenis = lenis

    let frame = 0
    function onAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reducedMotion.matches) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return
      const url = new URL(link.href)
      const { origin, pathname, search, hash } = window.location
      if (!url.hash || url.origin !== origin || url.pathname !== pathname || url.search !== search) return

      let id: string
      try {
        id = decodeURIComponent(url.hash.slice(1))
      } catch {
        return
      }
      const target = document.getElementById(id)
      if (!target && id !== "top") return
      event.preventDefault()

      // Let the mobile menu release its scroll lock before starting the trip.
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (url.hash !== hash) window.history.pushState(window.history.state, "", url.hash)
        const distance = Math.abs(target?.getBoundingClientRect().top ?? window.scrollY)
        const duration = Math.min(2.6, .65 + Math.sqrt(distance) / 47)
        lenis.scrollTo(target ?? 0, {
          duration,
          easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
          onComplete: () => {
            if (!target || (document.activeElement !== link && document.activeElement !== document.body)) return
            if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) {
              target.tabIndex = -1
              target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true })
            }
            target.focus({ preventScroll: true })
          },
        })
      })
    }

    window.addEventListener("click", onAnchorClick)
    return () => {
      window.removeEventListener("click", onAnchorClick)
      cancelAnimationFrame(frame)
      lenis.destroy()
      window.__lenis = undefined
    }
  }, [])

  return null
}
