"use client"

import { useEffect, useState } from "react"

export function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 480)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed bottom-6 left-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-white text-xl text-[#1a1a1a] shadow-sm transition-transform duration-300 hover:text-[#0e8f62] md:bottom-12 md:left-10 md:h-20 md:w-20 ${
        shown ? "translate-y-0" : "translate-y-40"
      }`}
    >
      ↑
    </a>
  )
}
