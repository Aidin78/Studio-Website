"use client"

import { useEffect, useState } from "react"
import { Magnetic } from "@/components/ui/magnetic"

export function BackToTop() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const shown = progress > 0.08
  const circumference = 2 * Math.PI * 22

  return (
    <div
      className={`fixed right-4 bottom-5 z-40 transition-[transform,opacity] duration-700 ease-out-expo md:right-8 md:bottom-8 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      }`}
    >
      <Magnetic>
        <a
          href="#top"
          aria-label="Back to top"
          tabIndex={shown ? 0 : -1}
          className="group relative grid size-14 place-items-center rounded-full bg-ink text-paper shadow-[0_15px_40px_rgba(0,0,0,0.25)]"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(242,240,235,0.15)" strokeWidth="1.5" />
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
            />
          </svg>
          <span className="relative overflow-hidden">
            <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">↑</span>
            <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
              ↑
            </span>
          </span>
        </a>
      </Magnetic>
    </div>
  )
}
