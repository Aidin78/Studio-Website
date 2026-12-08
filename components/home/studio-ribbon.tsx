"use client"

import { useEffect, useRef } from "react"
import { preloaderSkipped } from "@/components/preloader"

/** Matches the hero's intro delay, so the ribbon unfurls as the curtain lifts. */
const INTRO = 0.35
const HERO_CALM = .55
const COUNT = 84
const SIDES = 37

// Stack tilted elliptical hoops along a loop. The half twist makes a single
// continuous ribbon; sorting the hoops by depth keeps its crossings legible.
const hoops = Array.from({ length: COUNT }, (_, i) => {
  const u = (i / COUNT) * Math.PI * 2
  return Array.from({ length: SIDES }, (_, j) => {
    const v = (j / (SIDES - 1)) * Math.PI * 2
    const wide = .44 * Math.cos(v)
    const thin = .12 * Math.sin(v)
    const r = 1 + wide * Math.cos(u / 2) - thin * Math.sin(u / 2)
    return [r * Math.cos(u), r * Math.sin(u), wide * Math.sin(u / 2) + thin * Math.cos(u / 2)]
  })
})

// The same cross-section, used when a hoop rides the snake's path.
const section = Array.from({ length: SIDES }, (_, j) => {
  const v = (j / (SIDES - 1)) * Math.PI * 2
  return [.44 * Math.cos(v), .12 * Math.sin(v)]
})

/**
 * The ring's centre and size as fractions of the viewport while a gallery is
 * pinned. With `anchor`, the centre is instead taken across that element of
 * the stage, and the ring sits just above its middle, so it keeps clear of the
 * gallery's content at any width. `arrive` lets the ribbon finish coiling that
 * far into the pin, so a gallery right after a short section isn't rushed.
 */
type Corner = { desktop: [number, number, number], mobile: [number, number, number], arrive: number, anchor?: string }
const corners: Record<string, Corner> = {
  reel: { desktop: [.71, 0, .21], mobile: [.88, .82, .62], arrive: .45, anchor: "header" },
  phone: { desktop: [.86, .24, .34], mobile: [.94, .2, .6], arrive: 0 },
}

const clamp = (value: number) => Math.max(0, Math.min(1, value))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)
const smooth = (t: number) => {
  const x = clamp(t)
  return x * x * (3 - 2 * x)
}

type Ring = { cx: number, cy: number, radius: number, turn: number, pitch: number }
type Path = { xs: Float32Array, ys: Float32Array, arc: Float32Array, steps: number, top: number, span: number, length: number, waves: number }
/**
 * A place the ribbon rests as a ring, held between two scroll positions.
 * `drift` is how far the ring has stayed put on screen, while its stage is
 * pinned, before the snake has finished coiling into it.
 */
type Station = { ring: Ring, entryX: number, entryY: number, exitX: number, exitY: number, from: number, to: number, drift: number, stop?: string }
type Layer = { points: Float32Array, key: number, light: number, alpha: number, dark: boolean }

/** Projects ring hoop `i` to the screen; returns its mean depth. */
function ringHoop(i: number, ring: Ring, out: Float32Array) {
  const ca = Math.cos(ring.turn), sa = Math.sin(ring.turn)
  const cb = Math.cos(ring.pitch), sb = Math.sin(ring.pitch)
  let depth = 0
  hoops[i].forEach(([x, y, z], j) => {
    const h = y * cb - z * sb
    const d = y * sb + z * cb
    const k = ring.radius / (1 - d * .13)
    out[2 * j] = ring.cx + (x * ca - h * sa) * k
    out[2 * j + 1] = ring.cy + (x * sa + h * ca) * k
    depth += d
  })
  return depth / SIDES
}

/**
 * A winding line down the page between two rings, sampled with its arc
 * length so the hoops keep an even spacing however steep a bend is.
 */
function buildPath(x0: number, y0: number, x1: number, y1: number, vw: number, vh: number, mobile: boolean, calm: number): Path {
  const span = Math.max(1, y1 - y0)
  const steps = Math.max(2, Math.ceil(span / 6))
  const waves = Math.max(1, Math.round(span / (vh * (mobile ? 1.3 : 1.6))))
  // A leg with little scroll to spend winds less, so the snake isn't rushed.
  const amp = vw * (mobile ? .24 : .26) * calm
  const ease = Math.min(span * .35, vh * .6)
  const xs = new Float32Array(steps + 1)
  const ys = new Float32Array(steps + 1)
  const arc = new Float32Array(steps + 1)
  for (let k = 0; k <= steps; k++) {
    const q = k / steps
    const y = span * q
    let base = x0 + (vw / 2 - x0) * smooth(y / ease) * calm
    base += (x1 - base) * smooth((y - span + ease) / ease)
    const envelope = Math.sin(Math.PI * q) ** .35
    const swing = Math.sin(Math.PI * waves * q) + .18 * Math.sin(Math.PI * waves * q * 2.3 + .6)
    xs[k] = Math.max(vw * .06, Math.min(vw * .94, base - amp * swing * envelope))
    ys[k] = y0 + y
    if (k) arc[k] = arc[k - 1] + Math.hypot(xs[k] - xs[k - 1], ys[k] - ys[k - 1])
  }
  return { xs, ys, arc, steps, top: y0, span, length: arc[steps], waves }
}

const spot = { x: 0, y: 0, tx: 0, ty: 1, q: 0 }
function pointAt(path: Path, s: number) {
  const { arc, xs, ys } = path
  const target = Math.max(0, Math.min(path.length, s))
  let lo = 0, hi = path.steps
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (arc[mid] <= target) lo = mid
    else hi = mid
  }
  const f = (target - arc[lo]) / Math.max(1e-6, arc[hi] - arc[lo])
  const dx = xs[hi] - xs[lo], dy = ys[hi] - ys[lo]
  const length = Math.hypot(dx, dy) || 1
  spot.x = xs[lo] + dx * f
  spot.y = ys[lo] + dy * f
  spot.tx = dx / length
  spot.ty = dy / length
  spot.q = (lo + f) / path.steps
  return spot
}

/**
 * The studio's ribbon. It unfurls in the hero, then, as the page scrolls,
 * peels off its loop and slithers down the page as a snake. Where a section
 * pins the scroll it coils into a spinning ring in a corner, and at the end
 * it coils back into a ring in the footer. It is drawn under the content.
 */
export function StudioRibbon() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    const start = document.querySelector<HTMLElement>("[data-ribbon='start']")
    const end = document.querySelector<HTMLElement>("[data-ribbon='end']")
    const hero = start?.closest("section")
    if (!canvas || !ctx || !start || !end || !hero) return

    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const mobile = matchMedia("(max-width: 767.98px)")
    const born = performance.now() + (reduced.matches ? 0 : preloaderSkipped() ? .1 : INTRO) * 1000
    const themed = [...document.querySelectorAll<HTMLElement>("main [data-header], footer[data-header]")]
    const stops = [...document.querySelectorAll<HTMLElement>("[data-ribbon-stop]")]
    const pointer = { x: 0, y: 0, on: 0 }
    const tilt = { x: 0, y: 0, on: 0 }
    const ringBuffer = new Float32Array(SIDES * 2)
    const snakeBuffer = new Float32Array(SIDES * 2)
    const layers: Layer[] = Array.from({ length: COUNT * 2 }, () => ({ points: new Float32Array(SIDES * 2), key: 0, light: 0, alpha: 1, dark: true }))
    let paths: Path[] = []
    let pathKey = ""
    let pinned: HTMLElement[] = []
    let width = 0
    let height = 0
    let frame = 0
    let phase = 0
    let spin = 0
    let head = -1
    let velocity = 0
    let heroTwist = 0
    let previous = performance.now()

    function findPinned() {
      pinned = stops.filter((stop) => {
        const stage = stop.firstElementChild
        return stage && getComputedStyle(stage).position === "sticky" && stop.offsetHeight > innerHeight * 1.3
      })
    }

    function paint(time: number) {
      if (!ctx || !canvas) return
      frame = 0
      const still = reduced.matches
      const dt = Math.min(50, time - previous)
      previous = time
      const animated = !document.hidden && !still
      if (animated) {
        phase += dt * .00016
        spin += dt * .00026
      }
      const pointerEase = 1 - Math.exp(-dt / 225)
      tilt.x += ((still ? 0 : pointer.x) - tilt.x) * pointerEase
      tilt.y += ((still ? 0 : pointer.y) - tilt.y) * pointerEase
      tilt.on += ((still ? 0 : pointer.on) - tilt.on) * pointerEase

      const vw = width, vh = height
      const sy = scrollY
      const narrow = mobile.matches
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
      const body = Math.max(520, Math.min(820, vh * .72))
      const blend = Math.min(300, body * .36)
      const radius = Math.max(40, Math.min(96, vw * .068))
      const reveal = still ? 1 : easeOut(clamp((time - born) / 2000))
      // Where the (eased) cursor is, and how far its pull on the snake reaches.
      const mouseX = (tilt.x + 1) / 2 * vw, mouseY = (tilt.y + 1) / 2 * vh
      const reach = Math.max(170, Math.min(320, vw * .17))

      const a = start!.getBoundingClientRect()
      const b = end!.getBoundingClientRect()
      const h = hero!.getBoundingClientRect()
      heroTwist += (clamp(-h.top / Math.max(1, h.height)) - heroTwist) * (still ? 1 : .12)
      const bands = themed.map((el) => {
        const r = el.getBoundingClientRect()
        return [r.top, r.bottom, el.dataset.header === "dark" ? 1 : 0]
      })
      const darkAt = (y: number) => {
        for (const [top, bottom, dark] of bands) if (y >= top && y < bottom) return dark === 1
        return false
      }

      // Stations: the hero ring, a corner ring for each stop and
      // the footer ring. Page coordinates for the paths, screen for rings.
      const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2 + sy
      const x1 = b.left + b.width / 2, y1 = b.top + b.height / 2 + sy
      const stations: Station[] = [{
        ring: {
          cx: x0,
          cy: y0 - sy,
          radius: a.width * .328 * (.78 + .22 * reveal),
          turn: -.28 + Math.sin(phase) * .32 + tilt.x * .3 + heroTwist * 1.4 + (1 - reveal) * -1.1,
          pitch: -.87 + Math.cos(phase) * .13 + tilt.y * .18 - heroTwist * .5,
        },
        entryX: x0, entryY: y0, exitX: x0, exitY: y0, from: 0, to: 0, drift: 0,
      }]
      if (!still) {
        for (const stop of pinned) {
          const r = stop.getBoundingClientRect()
          const name = stop.dataset.ribbonStop ?? "reel"
          const corner = corners[name] ?? corners.reel
          const [fx, fy, fs] = narrow ? corner.mobile : corner.desktop
          const top = r.top + sy
          // Gallery controls scroll through the pin. Hold the ring for that
          // interval and reserve its travel for the surrounding page; a stop
          // may let the ring settle into its corner early in the pin.
          const to = top + r.height - stop.firstElementChild!.getBoundingClientRect().height
          const from = top + (to - top) * corner.arrive
          const size = Math.min(vw, vh * 1.4) * fs * .328
          let cx = vw * fx, cy = vh * fy
          const anchor = !narrow && corner.anchor ? stop.querySelector<HTMLElement>(corner.anchor) : null
          if (anchor) {
            // Where the anchor sits while the stage is pinned to the top.
            const box = anchor.getBoundingClientRect()
            const stage = stop.firstElementChild!.getBoundingClientRect()
            cx = box.left + box.width * fx
            cy = box.top - stage.top + box.height / 2 - size * .5
          }
          stations.push({
            // The ring stays with the pinned stage for the whole pin; the
            // path meets it where it sits as the pin begins.
            ring: { cx, cy: cy - (sy - Math.max(top, Math.min(to, sy))), radius: size, turn: 0, pitch: 0 },
            entryX: cx, entryY: top + cy, exitX: cx, exitY: to + cy, from, to, drift: Math.max(0, Math.min(sy, from) - top), stop: name,
          })
        }
      }
      stations.push({
        ring: { cx: x1, cy: y1 - sy, radius: b.width * .328, turn: 0, pitch: 0 },
        entryX: x1, entryY: y1, exitX: x1, exitY: y1, from: maxScroll, to: maxScroll, drift: 0,
      })

      const key = stations.map((s) => `${s.entryX | 0},${s.entryY | 0},${s.exitX | 0},${s.exitY | 0},${s.from | 0},${s.to | 0}`).join(";") + `;${vw},${vh}`
      if (key !== pathKey) {
        pathKey = key
        // The leg out of the hero has the least scroll to spend, so it winds less.
        paths = stations.slice(1).map((next, k) => buildPath(stations[k].exitX, stations[k].exitY, next.entryX, next.entryY, vw, vh, narrow, k ? 1 : HERO_CALM))
      }

      // The track runs ring, path, ring, path … ring. Each ring holds exactly
      // one body length, so the snake is fully coiled while it is parked.
      const zones: number[] = [0]
      paths.forEach((path, k) => zones.push(zones[k] + body + path.length))

      // Scroll drives the head. Between two stations the head covers the
      // path plus one body length (to coil fully) at a near-even pace, so the
      // speed is as low as the stretch allows, easing off at both ends.
      let target = zones[zones.length - 1] + body
      let omega = 6.5
      for (let k = 0; k < paths.length; k++) {
        const begin = stations[k].to, finish = stations[k + 1].from
        const pathStart = zones[k] + body
        if (sy <= begin) { target = pathStart; break }
        if (sy < finish) {
          const u = clamp((sy - begin) / Math.max(1, finish - begin))
          const distance = paths[k].length + body
          target = pathStart + (.5 * u + .5 * smooth(u)) * distance
          if (stations[k].stop === "phone") {
            // Lead the viewport as Services enters, then merge back into
            // the same path without holding or coiling the ribbon again.
            const exit = (sy - begin) / vh
            target += Math.min(vh * 1.15, distance * .25) * smooth(exit / .5) * (1 - u)
            omega += 2.5 * (1 - smooth(exit))
          }
          break
        }
      }
      // A critically damped spring, not a per-frame lerp: it is the same at
      // any frame rate and it eases in as well as out, so flicks of the
      // wheel or touch don't make the snake jump.
      if (still || head < 0) {
        head = target
        velocity = 0
      } else {
        const step = dt / 1000
        velocity += (omega * omega * (target - head) - 2 * omega * velocity) * step
        head += velocity * step
        if (Math.abs(target - head) < .05 && Math.abs(velocity) < .5) {
          head = target
          velocity = 0
        }
      }

      stations.forEach((station, k) => {
        if (!k) return
        const coiled = easeOut(clamp((head - zones[k]) / body))
        station.ring.turn = -.28 + spin + tilt.x * .3 + (1 - coiled) * -1.3
        station.ring.pitch = -.87 + Math.cos(phase + k) * .13 + tilt.y * .18
      })

      // The hero's ring fades the way its old CSS mask did: in from the left
      // on desktop, out downward on phones, and into the foot of the hero.
      const heroMask = (x: number, y: number) => {
        const side = narrow ? .75 * (1 - clamp((y - a.top - a.height * .3) / (a.height * .5))) : clamp((x - a.left) / (a.width * .3))
        const fromBottom = (h.bottom - y) / (h.height * .4)
        const floor = fromBottom >= 1 ? 1 : fromBottom >= .5 ? .3 + .7 * (fromBottom - .5) / .5 : .3 * clamp(fromBottom / .5)
        return side * floor
      }

      const shown = reveal * COUNT
      const heroLayers: Layer[] = []
      const flowLayers: Layer[] = []
      let used = 0

      const ringLayer = (i: number, ring: Ring, list: Layer[], alpha: number) => {
        if (ring.cy < -ring.radius * 2 || ring.cy > vh + ring.radius * 2) return
        const layer = layers[used++]
        const depth = ringHoop(i, ring, layer.points)
        layer.key = depth
        layer.light = clamp(.52 + depth * .49)
        layer.alpha = alpha
        layer.dark = darkAt(ring.cy)
        list.push(layer)
      }

      for (let i = 0; i < COUNT; i++) {
        const t = i / (COUNT - 1)
        const revealAlpha = clamp(shown - i)
        if (revealAlpha <= 0) continue
        if (still) {
          ringLayer(i, stations[0].ring, heroLayers, 1)
          ringLayer(i, stations[stations.length - 1].ring, flowLayers, 1)
          continue
        }

        // Which piece of the track this hoop is on.
        const s = head - t * body
        let k = 0
        while (k < paths.length && s >= zones[k + 1]) k++
        const sigma = s - zones[k] - body
        if (k === paths.length || sigma <= 0) {
          ringLayer(i, stations[k].ring, k ? flowLayers : heroLayers, revealAlpha)
          continue
        }

        // On a path: an oblique view of the cross-section, twisting along
        // the body and tapering towards the tail.
        const path = paths[k]
        const p = pointAt(path, sigma)
        const follow = 1 - t * .6
        let cx = p.x + tilt.x * radius * .5 * follow
        // While the next ring holds still on a pinned stage, the end of the
        // path stays with it, so the tail coils in without the ring moving.
        let cy = p.y - sy + stations[k + 1].drift * p.q + tilt.y * radius * .3 * follow
        // Near the cursor the body bends towards it and twists, like it is
        // curious; the pull fades with distance so the path still reads.
        const dx = mouseX - cx, dy = mouseY - cy
        const pull = tilt.on * Math.exp(-(dx * dx + dy * dy) / (2 * reach * reach))
        cx += dx * pull * .42
        cy += dy * pull * .42
        const lift = .14 * Math.cos(Math.PI * path.waves * p.q)
        const size = radius * (1 - .5 * Math.pow(t, 1.6)) * (.62 + .38 * smooth(t / .06)) * (1 + lift + pull * .22)
        const phi = t * Math.PI * 3 + phase * 1.4 + (tilt.x * .38 - tilt.y * .22) * follow + pull * 1.6
        const cp = Math.cos(phi), sp = Math.sin(phi)
        const nx = -p.ty, ny = p.tx
        section.forEach(([w, th], j) => {
          const u = w * cp - th * sp
          const v = w * sp + th * cp
          snakeBuffer[2 * j] = cx + (nx * u + p.tx * v * .62) * size
          snakeBuffer[2 * j + 1] = cy + (ny * u + p.ty * v * .62) * size
        })
        let light = clamp(.2 + .62 * Math.abs(cp) + .5 * lift)
        let order = t * 2 - 1
        let alpha = revealAlpha
        let centreY = cy

        // Near either end of a path the hoop eases out of, or into, a ring.
        const leaving = sigma < blend
        const arriving = path.length - sigma < blend
        const near = leaving && (!arriving || sigma < path.length - sigma) ? k : arriving ? k + 1 : -1
        const layer = layers[used++]
        if (near >= 0) {
          const ring = stations[near].ring
          const mix = smooth((near === k ? sigma : path.length - sigma) / blend)
          const depth = ringHoop(i, ring, ringBuffer)
          for (let n = 0; n < SIDES * 2; n++) layer.points[n] = ringBuffer[n] + (snakeBuffer[n] - ringBuffer[n]) * mix
          const ringLight = clamp(.52 + depth * .49)
          light = ringLight + (light - ringLight) * mix
          order = depth + (order - depth) * mix
          centreY = ring.cy + (cy - ring.cy) * mix
          if (near === 0) {
            const masked = heroMask(ringBuffer[0], ringBuffer[1])
            alpha *= masked + (1 - masked) * mix
          }
        } else {
          if (cy < -radius * 2 || cy > vh + radius * 2) { used--; continue }
          layer.points.set(snakeBuffer)
        }
        layer.key = order
        layer.light = light
        layer.alpha = alpha
        layer.dark = darkAt(centreY)
        flowLayers.push(layer)
      }

      // Outlines only: bright cyan over the dark sections, a deeper teal over
      // the light ones, with the far side of each hoop dimmer than the near.
      ctx.clearRect(0, 0, vw, vh)
      const draw = (list: Layer[], lineWidth: number) => {
        list.sort((p, q) => p.key - q.key)
        ctx.lineWidth = lineWidth
        for (const { points, light, alpha, dark } of list) {
          const shape = new Path2D()
          shape.moveTo(points[0], points[1])
          for (let n = 2; n < SIDES * 2; n += 2) shape.lineTo(points[n], points[n + 1])
          ctx.globalAlpha = alpha * (.3 + .7 * light)
          ctx.strokeStyle = dark
            ? `hsl(${183 - light * 19} 52% ${36 + light * 50}%)`
            : `hsl(${186 - light * 6} 58% ${46 - light * 24}%)`
          ctx.stroke(shape)
        }
        ctx.globalAlpha = 1
      }

      if (heroLayers.length) {
        draw(heroLayers, Math.max(.85, a.width * .0024))
        ctx.globalCompositeOperation = "destination-in"
        const side = narrow
          ? ctx.createLinearGradient(0, a.top + a.height * .3, 0, a.top + a.height * .8)
          : ctx.createLinearGradient(a.left, 0, a.left + a.width * .3, 0)
        side.addColorStop(0, narrow ? "rgba(0,0,0,.75)" : "rgba(0,0,0,0)")
        side.addColorStop(1, narrow ? "rgba(0,0,0,0)" : "rgba(0,0,0,1)")
        ctx.fillStyle = side
        ctx.fillRect(0, 0, vw, vh)
        const floor = ctx.createLinearGradient(0, h.bottom - h.height * .4, 0, h.bottom)
        floor.addColorStop(0, "rgba(0,0,0,1)")
        floor.addColorStop(.5, "rgba(0,0,0,.3)")
        floor.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = floor
        ctx.fillRect(0, 0, vw, vh)
        ctx.globalCompositeOperation = "source-over"
      }
      draw(flowLayers, Math.max(1, Math.min(1.8, radius * .019)))

      if (animated) frame = requestAnimationFrame(paint)
    }

    function refresh() {
      if (frame) return
      frame = requestAnimationFrame(paint)
    }
    function relayout() {
      findPinned()
      pathKey = ""
      refresh()
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(devicePixelRatio, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      relayout()
    })
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      pointer.x = 2 * event.clientX / innerWidth - 1
      pointer.y = 2 * event.clientY / innerHeight - 1
      pointer.on = 1
    }
    const reset = () => { pointer.x = pointer.y = pointer.on = 0 }
    resize.observe(canvas)
    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", reset)
    window.addEventListener("scroll", refresh, { passive: true })
    reduced.addEventListener("change", relayout)
    mobile.addEventListener("change", relayout)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", reset)
      window.removeEventListener("scroll", refresh)
      reduced.removeEventListener("change", relayout)
      mobile.removeEventListener("change", relayout)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])

  return <canvas aria-hidden="true" ref={ref} className="studio-ribbon" />
}
