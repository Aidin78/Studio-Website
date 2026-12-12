"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import { BrowserFrame } from "@/components/work/case-study/browser-frame"
import { ImageLightbox, useImageLightbox } from "@/components/work/case-study/image-lightbox"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type DecisionsProps = {
  decisions: WorkCaseStudy["decisions"]
  urlLabel: string
}

function DecisionRow({
  decision,
  index,
  urlLabel,
  onOpen,
}: {
  decision: WorkCaseStudy["decisions"][number]
  index: number
  urlLabel: string
  onOpen: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  // The whole frame drifts, so the screenshot is never cropped.
  const frameY = useTransform(scrollYProgress, [0, 1], [36, -36])
  const reverse = index % 2 === 1

  return (
    <article
      ref={ref}
      className={`grid items-center gap-8 md:grid-cols-12 md:gap-10 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl will-change-transform md:col-span-7 md:rounded-3xl"
        style={reduce ? undefined : { y: frameY }}
      >
        <BrowserFrame url={urlLabel} className="rounded-2xl md:rounded-3xl">
          <div className="relative aspect-[16/10] overflow-hidden">
            <SmoothImage
              src={decision.image.src}
              alt={decision.image.alt}
              width={decision.image.width}
              height={decision.image.height}
              sizes="(min-width: 1344px) 700px, (min-width: 768px) 55vw, 92vw"
              className="h-full w-full object-cover"
            />
          </div>
        </BrowserFrame>
        <button
          type="button"
          data-cursor="View"
          aria-label={`View ${decision.title}`}
          onClick={onOpen}
          className="absolute inset-0 rounded-3xl focus-visible:outline-offset-[-6px]"
        />
      </motion.div>
      <div className="md:col-span-5">
        <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.035em]">
          {decision.title}
        </h3>
        <p className="mt-4 max-w-prose text-base leading-7 text-muted">{decision.description}</p>
      </div>
    </article>
  )
}

export function CaseStudyDecisions({ decisions, urlLabel }: DecisionsProps) {
  const lightbox = useImageLightbox()
  const images = decisions.map((decision) => ({ ...decision.image, caption: decision.title }))

  return (
    <section
      data-header="light"
      aria-labelledby="case-decisions-title"
      className="bg-paper py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <h2
          id="case-decisions-title"
          className="font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.95] font-light tracking-[-0.045em]"
        >
          Design decisions
        </h2>
        <div className="mt-12 space-y-20 md:mt-16 md:space-y-28">
          {decisions.map((decision, index) => (
            <DecisionRow
              key={decision.title}
              decision={decision}
              index={index}
              urlLabel={urlLabel}
              onOpen={() => lightbox.open(index)}
            />
          ))}
        </div>
      </div>
      <ImageLightbox
        images={images}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.open}
      />
    </section>
  )
}
