"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

export const ease = [0.22, 1, 0.36, 1] as const

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Fades, lifts, and un-blurs its content once it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 48 }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`motion-reduce:opacity-100! motion-reduce:filter-none! motion-reduce:transform-none! ${className ?? ""}`}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  )
}
