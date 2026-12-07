"use client"

import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type StatsProps = {
  stats: WorkCaseStudy["stats"]
}

function StatValue({ value, suffix, active }: { value: number; suffix?: string; active: boolean }) {
  const reduce = useReducedMotion()
  const motionValue = useMotionValue(reduce ? value : 0)
  const spring = useSpring(motionValue, { stiffness: 45, damping: 18, mass: 0.8 })
  const [display, setDisplay] = useState(reduce ? value : 0)

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(Math.round(latest))
  })

  useEffect(() => {
    if (!active) return
    motionValue.set(reduce ? value : 0)
    if (reduce) return
    const frame = requestAnimationFrame(() => motionValue.set(value))
    return () => cancelAnimationFrame(frame)
  }, [active, motionValue, reduce, value])

  return (
    <motion.span className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-light tracking-[-0.05em] tabular-nums">
      {display}
      {suffix ?? ""}
    </motion.span>
  )
}

export function CaseStudyStats({ stats }: StatsProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })

  return (
    <section
      ref={ref}
      data-header="light"
      aria-labelledby="case-stats-title"
      className="border-y border-line bg-paper py-16 md:py-20"
    >
      <h2 id="case-stats-title" className="sr-only">
        Project figures
      </h2>
      <ul className="mx-auto grid w-full max-w-[84rem] grid-cols-2 px-5 sm:grid-cols-3 md:grid-cols-5 md:px-10">
        {stats.map((stat, index) => (
          <li
            key={stat.label}
            className={`flex flex-col gap-3 px-4 py-2 ${index > 0 ? "border-l border-line" : ""} ${
              index === 2 ? "max-sm:border-l-0 max-sm:pl-0" : ""
            } ${index === 3 ? "sm:max-md:border-l-0 sm:max-md:pl-0" : ""}`}
          >
            <StatValue value={stat.value} suffix={stat.suffix} active={inView} />
            <p className="text-sm text-muted">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
