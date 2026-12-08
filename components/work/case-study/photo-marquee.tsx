"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type PhotoMarqueeProps = {
  photos: WorkCaseStudy["photos"]
  title?: string
}

function MarqueeRow({
  photos,
  x,
  reverse,
}: {
  photos: WorkCaseStudy["photos"]
  x: ReturnType<typeof useTransform<number, string>>
  reverse?: boolean
}) {
  const items = reverse ? [...photos].reverse() : photos

  return (
    <motion.div style={{ x }} className="flex w-max gap-4 will-change-transform md:gap-5">
      {[0, 1].map((copy) =>
        items.map((photo) => (
          <figure
            key={`${copy}-${photo.src}`}
            className="group relative h-[clamp(12rem,24vw,22rem)] shrink-0 overflow-hidden rounded-2xl"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            <SmoothImage
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 768px) 28vw, 70vw"
              className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          </figure>
        )),
      )}
    </motion.div>
  )
}

export function PhotoMarquee({ photos, title = "The studio’s own photography carries the site." }: PhotoMarqueeProps) {
  const section = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const mid = Math.ceil(photos.length / 2)
  const rowA = photos.slice(0, mid)
  const rowB = photos.slice(mid)

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  })
  const xA = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"])
  const xB = useTransform(scrollYProgress, [0, 1], ["-25%", "-5%"])

  return (
    <section
      ref={section}
      data-header="dark"
      aria-labelledby="case-photos-title"
      className="overflow-hidden bg-ink py-20 text-paper md:py-28"
    >
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <h2
          id="case-photos-title"
          className="max-w-[18ch] font-serif text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.1] font-light tracking-[-0.035em]"
        >
          {title}
        </h2>
      </div>

      <div className="mt-12 space-y-4 md:mt-16 md:space-y-5">
        {reduce ? (
          <>
            <div className="flex gap-4 overflow-x-auto px-5 md:gap-5 md:px-10">
              {rowA.map((photo) => (
                <figure
                  key={photo.src}
                  className="relative h-[clamp(12rem,24vw,22rem)] shrink-0 overflow-hidden rounded-2xl"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <SmoothImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 28vw, 70vw"
                    className="h-full w-full object-cover"
                  />
                </figure>
              ))}
            </div>
            <div className="flex gap-4 overflow-x-auto px-5 md:gap-5 md:px-10">
              {rowB.map((photo) => (
                <figure
                  key={photo.src}
                  className="relative h-[clamp(12rem,24vw,22rem)] shrink-0 overflow-hidden rounded-2xl"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <SmoothImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 28vw, 70vw"
                    className="h-full w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </>
        ) : (
          <>
            <MarqueeRow photos={rowA} x={xA} />
            <MarqueeRow photos={rowB} x={xB} reverse />
          </>
        )}
      </div>
    </section>
  )
}
