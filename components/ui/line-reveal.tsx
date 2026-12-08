"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef, type ElementType } from "react"

const ease = [0.22, 1, 0.36, 1] as const

type LineRevealProps = {
  text: string
  as?: ElementType
  id?: string
  className?: string
  /** "mount" plays on load, "view" plays when scrolled into view. */
  trigger?: "mount" | "view"
  delay?: number
  stagger?: number
  /** Words (as written in `text`) set in the serif italic for emphasis. */
  italic?: readonly string[]
}

/**
 * Each word rises out of its own mask, with a slight tilt that settles.
 * The heading itself is observed (the words start clipped, so they can't be
 * observed). Screen readers get the plain sentence.
 */
export function LineReveal({
  text,
  as: Tag = "h2",
  id,
  className,
  trigger = "view",
  delay = 0,
  stagger = 0.04,
  italic = [],
}: LineRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" })
  const play = trigger === "mount" || seen
  const words = text.split(" ")

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom"
        >
          <motion.span
            className={`inline-block origin-bottom-left will-change-transform motion-reduce:transform-none! ${italic.includes(word) ? "pr-[0.04em] italic" : ""}`}
            initial={{ y: "110%", rotate: 4 }}
            animate={play ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: reduce ? 0 : 1.1, delay: reduce ? 0 : delay + index * stagger, ease }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  )
}
