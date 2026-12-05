"use client"

import { useEffect, useRef } from "react"

type SmokeFieldProps = {
  className?: string
}

type Orb = {
  angle: number
  spin: number
  orbit: number
  size: number
  color: string
}

type Puff = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  radius: number
  color: string
}

const orbs: Orb[] = [
  { angle: 0.4, spin: 0.18, orbit: 0.2, size: 0.46, color: "32, 140, 150" },
  { angle: 1.7, spin: -0.14, orbit: 0.26, size: 0.52, color: "12, 70, 88" },
  { angle: 3.1, spin: 0.11, orbit: 0.15, size: 0.34, color: "120, 214, 204" },
  { angle: 4.4, spin: -0.16, orbit: 0.22, size: 0.4, color: "20, 110, 120" },
]

const puffColors = ["150, 230, 224", "64, 195, 197", "180, 236, 230", "40, 120, 130"]

export function SmokeField({ className = "" }: SmokeFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) {
      return
    }

    const context = canvas.getContext("2d")
    if (!context) {
      return
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const pointer = { x: 0.68, y: 0.38 }
    const current = { x: 0.68, y: 0.38 }
    const previous = { x: 0.68, y: 0.38 }
    const puffs: Puff[] = []
    let frame = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(width * ratio))
      canvas.height = Math.max(1, Math.floor(height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.hypot(dx, dy)
      if (speed < 0.002) {
        return
      }
      puffs.push({
        x: x * width,
        y: y * height,
        vx: -dy * width * 0.35 + dx * width * 0.08,
        vy: dx * height * 0.35 + dy * height * 0.08,
        life: 1,
        radius: Math.min(width, height) * (0.08 + Math.min(speed, 0.2) * 1.4),
        color: puffColors[puffs.length % puffColors.length],
      })
      if (puffs.length > 70) {
        puffs.splice(0, puffs.length - 70)
      }
    }

    const drawOrb = (x: number, y: number, radius: number, color: string, alpha: number) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, `rgba(${color}, ${alpha})`)
      gradient.addColorStop(0.42, `rgba(${color}, ${alpha * 0.28})`)
      gradient.addColorStop(1, `rgba(${color}, 0)`)
      context.fillStyle = gradient
      context.beginPath()
      context.arc(x, y, radius, 0, Math.PI * 2)
      context.fill()
    }

    const draw = (time: number) => {
      current.x += (pointer.x - current.x) * 0.06
      current.y += (pointer.y - current.y) * 0.06
      context.clearRect(0, 0, width, height)
      context.fillStyle = "#071018"
      context.fillRect(0, 0, width, height)
      context.globalCompositeOperation = "lighter"

      orbs.forEach((orb) => {
        const turn = media.matches ? orb.angle : orb.angle + time * orb.spin * 0.001
        const x = width * (0.52 + Math.cos(turn) * orb.orbit + (current.x - 0.55) * 0.48)
        const y = height * (0.42 + Math.sin(turn * 0.8) * orb.orbit * 0.7 + (current.y - 0.4) * 0.4)
        drawOrb(x, y, orb.size * Math.min(width, height), orb.color, 0.5)
      })

      for (let index = puffs.length - 1; index >= 0; index -= 1) {
        const puff = puffs[index]
        puff.x += puff.vx
        puff.y += puff.vy
        puff.vx *= 0.985
        puff.vy *= 0.985
        puff.life -= 0.007
        if (puff.life <= 0) {
          puffs.splice(index, 1)
          continue
        }
        drawOrb(puff.x, puff.y, puff.radius * (0.7 + (1 - puff.life) * 0.6), puff.color, 0.22 * puff.life)
      }

      context.globalCompositeOperation = "source-over"
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) {
        return
      }
      const nextX = (event.clientX - rect.left) / rect.width
      const nextY = (event.clientY - rect.top) / rect.height
      spawn(nextX, nextY, nextX - previous.x, nextY - previous.y)
      previous.x = nextX
      previous.y = nextY
      pointer.x = nextX
      pointer.y = nextY
    }

    resize()
    draw(0)
    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    parent.addEventListener("pointermove", onPointerMove)

    if (!media.matches) {
      const tick = (time: number) => {
        draw(time)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointermove", onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
