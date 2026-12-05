"use client"

import { useEffect, useRef, useState } from "react"

/**
 * A small blended dot that trails the pointer. Over elements marked with
 * data-cursor="Label" it grows into a labelled disc; over links it swells.
 * Hidden for touch, coarse pointers, and reduced motion (see globals.css).
 */
export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState("")

  useEffect(() => {
    const root = rootRef.current
    if (!root || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return
    }

    const target = { x: -100, y: -100 }
    const current = { x: -100, y: -100 }
    let frame = 0
    let running = false

    const tick = () => {
      current.x += (target.x - current.x) * 0.2
      current.y += (target.y - current.y) * 0.2
      root.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.1) {
        frame = requestAnimationFrame(tick)
      } else {
        running = false
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return
      }
      target.x = event.clientX
      target.y = event.clientY
      root.dataset.hidden = "false"
      if (!running) {
        running = true
        frame = requestAnimationFrame(tick)
      }
    }

    const onOver = (event: PointerEvent) => {
      const element = event.target as Element | null
      const labelled = element?.closest<HTMLElement>("[data-cursor]")
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "")
        root.dataset.state = "label"
        return
      }
      root.dataset.state = element?.closest("a, button, [role='button'], label, input, textarea")
        ? "link"
        : "default"
    }

    const onLeave = () => {
      root.dataset.hidden = "true"
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerover", onOver, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerover", onOver)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div ref={rootRef} className="cursor" data-state="default" data-hidden="true" aria-hidden="true">
      <span className="cursor__dot" />
      <span className="cursor__label">{label}</span>
    </div>
  )
}
