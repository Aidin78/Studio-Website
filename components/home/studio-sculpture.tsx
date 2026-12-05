"use client"

import { useEffect, useRef } from "react"

// Stack tilted elliptical hoops along a loop. The half twist makes a single
// continuous ribbon; sorting the hoops by depth keeps its crossings legible.
const hoops = Array.from({ length: 84 }, (_, i) => {
  const u = (i / 84) * Math.PI * 2
  return Array.from({ length: 37 }, (_, j) => {
    const v = (j / 36) * Math.PI * 2
    const wide = .44 * Math.cos(v)
    const thin = .12 * Math.sin(v)
    const r = 1 + wide * Math.cos(u / 2) - thin * Math.sin(u / 2)
    return [r * Math.cos(u), r * Math.sin(u), wide * Math.sin(u / 2) + thin * Math.cos(u / 2)]
  })
})

export function StudioSculpture() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest("section")
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !hero) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let frame = 0
    let size = 0
    let phase = 0
    let previous = 0
    let pointer = 0
    let tilt = 0

    function paint(time: number) {
      if (!ctx || !canvas) return
      frame = 0
      const dt = Math.min(50, time - previous)
      const animated = visible && !document.hidden && !reduced.matches
      if (animated && dt < 30) {
        frame = requestAnimationFrame(paint)
        return
      }
      previous = time
      if (animated) phase += dt * .00017
      tilt += ((reduced.matches ? 0 : pointer) - tilt) * .08
      const turn = -.28 + Math.sin(phase) * .32 + tilt * .18
      const pitch = -.87 + Math.cos(phase) * .13
      const ca = Math.cos(turn), sa = Math.sin(turn)
      const cb = Math.cos(pitch), sb = Math.sin(pitch)
      const radius = size * .328
      ctx.clearRect(0, 0, size, size)
      const layers = hoops.map(points => {
        const path = new Path2D()
        let depth = 0
        points.forEach(([x, y, z], i) => {
          const h = y * cb - z * sb
          const d = y * sb + z * cb
          const k = radius / (1 - d * .13)
          const px = size / 2 + (x * ca - h * sa) * k
          const py = size / 2 + (x * sa + h * ca) * k
          if (i === 0) path.moveTo(px, py)
          else path.lineTo(px, py)
          depth += d
        })
        return { path, depth: depth / points.length }
      })
      layers.sort((a, b) => a.depth - b.depth)
      for (const { path, depth } of layers) {
        const light = Math.max(0, Math.min(1, .52 + depth * .49))
        ctx.fillStyle = `hsl(184 48% ${9 + light * 20}%)`
        ctx.strokeStyle = `hsl(${183 - light * 19} 50% ${28 + light * 57}%)`
        ctx.lineWidth = Math.max(.85, size * .0024)
        ctx.fill(path)
        ctx.stroke(path)
      }
      if (animated) frame = requestAnimationFrame(paint)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      previous = performance.now()
      paint(previous)
    }
    const resize = new ResizeObserver(() => {
      size = canvas.clientWidth
      const ratio = Math.min(devicePixelRatio, 1.5)
      canvas.width = canvas.height = Math.round(size * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      refresh()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    const move = (event: PointerEvent) => { if (event.pointerType === "mouse") pointer = 2 * event.clientX / innerWidth - 1 }
    const reset = () => { pointer = 0 }
    resize.observe(canvas)
    observer.observe(hero)
    hero.addEventListener("pointermove", move)
    hero.addEventListener("pointerleave", reset)
    reduced.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", reset)
      reduced.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])

  return <canvas aria-hidden="true" ref={ref} className="studio-sculpture" />
}
