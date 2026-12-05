"use client"

import { motion, useReducedMotion, useSpring } from "motion/react"
import type { PointerEvent, ReactNode } from "react"

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

/** Pulls its content gently toward the pointer, then springs back. */
export function Magnetic({ children, className = "", strength = 0.35 }: MagneticProps) {
  const reduce = useReducedMotion()
  const spring = { stiffness: 180, damping: 16, mass: 0.4 }
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)

  function onMove(event: PointerEvent<HTMLSpanElement>) {
    if (reduce || event.pointerType !== "mouse") {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }

  function onLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className={`inline-flex ${className}`}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.span>
  )
}
