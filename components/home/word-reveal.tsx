"use client"

import { motion, useReducedMotion } from "motion/react"

const ease = [0.22, 1, 0.36, 1] as const

type WordRevealProps = {
  text: string
  className?: string
  id?: string
}

export function WordReveal({ text, className, id }: WordRevealProps) {
  const reduce = useReducedMotion()
  const words = text.split(" ")

  return (
    <h1 id={id} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reduce ? 0 : 0.9,
              delay: reduce ? 0 : 0.08 + index * 0.045,
              ease,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </h1>
  )
}
