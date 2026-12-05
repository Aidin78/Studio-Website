"use client"

import { useEffect, useRef } from "react"

const COUNT = 84

// Stack tilted elliptical hoops along a loop. The half twist makes a single
// continuous ribbon; sorting the hoops by depth keeps its crossings legible.
const hoops = Array.from({ length: COUNT }, (_, i) => {
  const u = (i / COUNT) * Math.PI * 2
  return Array.from({ length: 37 }, (_, j) => {
    const v = (j / 36) * Math.PI * 2
    const wide = .44 * Math.cos(v)
    const thin = .12 * Math.sin(v)
    const r = 1 + wide * Math.cos(u / 2) - thin * Math.sin(u / 2)
    return [r * Math.cos(u), r * Math.sin(u), wide * Math.sin(u / 2) + thin * Math.cos(u / 2)]
  })
})

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)

/**
 * The studio's ribbon. It unfurls hoop by hoop as the page opens, turns
 * slowly on its own, leans toward the pointer, and twists further as the
 * hero is scrolled away.
 */
export function StudioSculpture({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest("section")
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !hero) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const born = performance.now() + delay * 1000
    let visible = true
    let frame = 0
    let size = 0
    let phase = 0
    let previous = performance.now()
    const pointer = { x: 0, y: 0 }
    const tilt = { x: 0, y: 0 }
    let scroll = 0

    function paint(time: number) {
      if (!ctx || !canvas) return
      frame = 0
      const still = reduced.matches
      const dt = Math.min(50, time - previous)
      previous = time
      const reveal = still ? 1 : easeOut(clamp((time - born) / 2000))
      const animated = visible && !document.hidden && !still
      if (animated) phase += dt * .00016

      const rect = hero!.getBoundingClientRect()
      const target = clamp(-rect.top / Math.max(1, rect.height))
      scroll += (target - scroll) * (still ? 1 : .12)
      tilt.x += ((still ? 0 : pointer.x) - tilt.x) * .06
      tilt.y += ((still ? 0 : pointer.y) - tilt.y) * .06

      const turn = -.28 + Math.sin(phase) * .32 + tilt.x * .3 + scroll * 1.4 + (1 - reveal) * -1.1
      const pitch = -.87 + Math.cos(phase) * .13 + tilt.y * .18 - scroll * .5
      const ca = Math.cos(turn), sa = Math.sin(turn)
      const cb = Math.cos(pitch), sb = Math.sin(pitch)
      const radius = size * .328 * (.78 + .22 * reveal)
      const shown = reveal * COUNT

      ctx.clearRect(0, 0, size, size)
      const layers: { path: Path2D, depth: number, alpha: number }[] = []
      hoops.forEach((points, index) => {
        const alpha = clamp(shown - index)
        if (alpha <= 0) return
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
        layers.push({ path, depth: depth / points.length, alpha })
      })
      layers.sort((a, b) => a.depth - b.depth)
      ctx.lineWidth = Math.max(.85, size * .0024)
      for (const { path, depth, alpha } of layers) {
        const light = clamp(.52 + depth * .49)
        ctx.globalAlpha = alpha
        ctx.fillStyle = `hsl(184 48% ${9 + light * 20}%)`
        ctx.strokeStyle = `hsl(${183 - light * 19} 52% ${28 + light * 57}%)`
        ctx.fill(path)
        ctx.stroke(path)
      }
      ctx.globalAlpha = 1

      const settling = Math.abs(target - scroll) > .001 || Math.abs(pointer.x - tilt.x) + Math.abs(pointer.y - tilt.y) > .002
      if (animated || (visible && (reveal < 1 || settling))) frame = requestAnimationFrame(paint)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(paint)
    }
    const resize = new ResizeObserver(() => {
      size = canvas.clientWidth
      const ratio = Math.min(devicePixelRatio, 1.75)
      canvas.width = canvas.height = Math.round(size * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      refresh()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      pointer.x = 2 * event.clientX / innerWidth - 1
      pointer.y = 2 * event.clientY / innerHeight - 1
      if (!frame) refresh()
    }
    const reset = () => { pointer.x = pointer.y = 0 }
    const onScroll = () => { if (!frame) refresh() }
    resize.observe(canvas)
    observer.observe(hero)
    hero.addEventListener("pointermove", move)
    hero.addEventListener("pointerleave", reset)
    window.addEventListener("scroll", onScroll, { passive: true })
    reduced.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", reset)
      window.removeEventListener("scroll", onScroll)
      reduced.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [delay])

  return <canvas aria-hidden="true" ref={ref} className="studio-sculpture" />
}
