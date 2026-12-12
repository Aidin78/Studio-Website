"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import { ImageLightbox, useImageLightbox } from "@/components/work/case-study/image-lightbox"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type MobileScreensProps = {
  screens: WorkCaseStudy["mobileScreens"]
}

const parallaxRanges = [
  ["8%", "-8%"],
  ["16%", "-16%"],
  ["10%", "-12%"],
  ["14%", "-6%"],
] as const

function PhoneFrame({
  screen,
  index,
  onOpen,
}: {
  screen: WorkCaseStudy["mobileScreens"][number]
  index: number
  onOpen: () => void
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const range = parallaxRanges[index % parallaxRanges.length]
  const y = useTransform(scrollYProgress, [0, 1], [...range])

  return (
    <figure ref={ref} className="case-study-phone shrink-0 snap-center">
      <motion.div
        className="phone-device mx-auto"
        style={reduce ? undefined : { y }}
      >
        <span className="phone-key phone-key-action" />
        <span className="phone-key phone-key-up" />
        <span className="phone-key phone-key-down" />
        <span className="phone-key phone-key-power" />
        <div className="phone-display">
          <SmoothImage
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(min-width: 900px) 15rem, 55vw"
            className="h-full w-full object-cover object-top"
          />
          <button
            type="button"
            data-cursor="View"
            aria-label={`View ${screen.caption}`}
            onClick={onOpen}
            className="absolute inset-0 z-[4] focus-visible:outline-offset-[-6px]"
          />
          <span className="phone-island pointer-events-none" style={{ zIndex: 5 }} />
        </div>
      </motion.div>
      <figcaption className="mt-5 text-center text-sm text-ink/65">{screen.caption}</figcaption>
    </figure>
  )
}

export function MobileScreens({ screens }: MobileScreensProps) {
  const lightbox = useImageLightbox()
  if (screens.length === 0) return null
  const items = screens.slice(0, 4)

  return (
    <section
      data-header="light"
      aria-labelledby="case-mobile-title"
      className="case-study-mobile py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <p className="mb-4 flex items-center gap-3 text-sm font-medium">
          <span className="size-1.5 rounded-full bg-accent" />
          On mobile
        </p>
        <h2
          id="case-mobile-title"
          className="max-w-[14ch] font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.95] font-light tracking-[-0.045em]"
        >
          Built for the hand first.
        </h2>
      </div>

      <div className="case-study-phone-row mt-12 md:mt-16">
        {items.map((screen, index) => (
          <PhoneFrame key={screen.src} screen={screen} index={index} onOpen={() => lightbox.open(index)} />
        ))}
      </div>
      <ImageLightbox
        images={items}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.open}
      />
    </section>
  )
}
