"use client"

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"
import { useRef } from "react"

type MarqueeProps = {
  items: readonly string[]
  /** Percent of one copy travelled per second at rest. */
  speed?: number
  className?: string
}

const wrap = (min: number, max: number, value: number) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

/**
 * An endless band of words. It drifts on its own, speeds up with the scroll,
 * and flips direction when the visitor scrolls back up.
 */
export function Marquee({ items, speed = 3, className = "" }: MarqueeProps) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const direction = useRef(1)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false })
  const x = useTransform(base, (value) => `${wrap(-50, 0, value)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const kick = boost.get()
    if (kick < 0) direction.current = -1
    else if (kick > 0) direction.current = 1
    // Two copies sit side by side, so one copy is 50% of the track.
    const move = direction.current * speed * (delta / 1000) * (1 + Math.abs(kick))
    base.set(base.get() - move / 2)
  })

  const copy = (hidden: boolean) => (
    <span aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {/* Repeat inside each copy so a copy is always wider than the screen. */}
      {[...items, ...items].map((item, index) => (
        <span key={index} className="flex items-center">
          <span className="px-[0.35em]">{item}</span>
          <span aria-hidden="true" className="mx-[0.25em] inline-block size-[0.14em] rounded-full bg-accent" />
        </span>
      ))}
    </span>
  )

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="marquee-track" style={{ x: reduce ? 0 : x }}>
        {copy(false)}
        {copy(true)}
      </motion.div>
    </div>
  )
}
