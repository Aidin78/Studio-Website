"use client"

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { useRef } from "react"
import { AutoplayVideo } from "@/components/work/case-study/autoplay-video"
import { BrowserFrame } from "@/components/work/case-study/browser-frame"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type ExpandingReelProps = {
  reel: WorkCaseStudy["reel"]
  urlLabel: string
  title: string
}

export function ExpandingReel({ reel, urlLabel, title }: ExpandingReelProps) {
  const section = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "start start"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 })
  const width = useTransform(progress, [0, 1], ["78%", "100%"])
  const radius = useTransform(progress, [0, 1], [28, 12])
  const y = useTransform(progress, [0, 1], [36, 0])

  return (
    <section
      ref={section}
      data-header="dark"
      aria-labelledby="case-reel-title"
      className="bg-ink px-5 pb-20 text-paper md:px-10 md:pb-28"
    >
      <h2 id="case-reel-title" className="sr-only">
        Project walkthrough
      </h2>
      <motion.div
        className="mx-auto will-change-transform"
        style={
          reduce
            ? { width: "100%" }
            : {
                width,
                y,
                borderRadius: radius,
              }
        }
      >
        <BrowserFrame url={urlLabel} className="rounded-[inherit]">
          <AutoplayVideo
            mp4={reel.mp4}
            webm={reel.webm}
            poster={reel.poster}
            width={reel.width}
            height={reel.height}
            aria-label={`${title} website walkthrough`}
            className="block h-auto w-full"
          />
        </BrowserFrame>
      </motion.div>
      <p className="mx-auto mt-4 max-w-[84rem] text-sm text-paper/50">
        {reel.caption}
      </p>
    </section>
  )
}
