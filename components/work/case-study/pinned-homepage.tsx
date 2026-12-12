"use client"

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import { BrowserFrame } from "@/components/work/case-study/browser-frame"
import { ImageLightbox, useImageLightbox } from "@/components/work/case-study/image-lightbox"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type PinnedHomepageProps = {
  fullHomepage: WorkCaseStudy["fullHomepage"]
  homepageSections: WorkCaseStudy["homepageSections"]
  urlLabel: string
}

export function PinnedHomepage({ fullHomepage, homepageSections, urlLabel }: PinnedHomepageProps) {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [travel, setTravel] = useState(0)
  const [imageHeight, setImageHeight] = useState<number>()
  const [wide, setWide] = useState(false)
  const lightbox = useImageLightbox()

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px)")
    const sync = () => setWide(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const node = frame.current
    if (!node) return

    const measure = () => {
      const width = node.clientWidth
      if (!width) return
      const renderedHeight = (width / fullHomepage.width) * fullHomepage.height
      // A page shorter than the frame would leave an empty band below it: shrink the frame to fit.
      setImageHeight(renderedHeight)
      setTravel(Math.max(0, renderedHeight - node.clientHeight))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [fullHomepage.height, fullHomepage.width])

  // Pin and scrub only when the page is taller than its frame; a short page has nothing to scroll.
  const scrub = wide && !reduce && travel > 24
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32 })
  const imageY = useTransform(progress, [0, 1], [0, -travel])

  useMotionValueEvent(progress, "change", (value) => {
    if (!scrub) return
    const count = homepageSections.length
    if (count === 0) return
    setActive(Math.min(count - 1, Math.floor(value * count)))
  })

  return (
    <section
      ref={section}
      id="project-homepage"
      data-header="light"
      aria-labelledby="case-homepage-title"
      className={`case-study-homepage bg-paper ${scrub ? "case-study-homepage--pin" : ""}`}
    >
      <div className="case-study-homepage-stage">
        <div className="mx-auto grid w-full max-w-[84rem] items-center gap-10 px-5 md:px-10 min-[900px]:grid-cols-12">
          <div className="min-[900px]:col-span-5">
            <h2
              id="case-homepage-title"
              className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] font-light tracking-[-0.045em]"
            >
              The complete homepage
            </h2>
            <ol className="mt-8 space-y-1">
              {homepageSections.map((item, index) => {
                const current = scrub ? active === index : true
                return (
                  <li key={item.title} className="relative border-b border-line py-4 pl-4">
                    <span
                      aria-hidden="true"
                      className={`absolute top-4 bottom-4 left-0 w-px transition-colors duration-500 ${
                        current ? "bg-accent" : "bg-transparent"
                      }`}
                    />
                    <h3
                      className={`font-serif text-xl tracking-[-0.02em] transition-colors duration-500 ${
                        current ? "text-ink" : "text-muted"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 max-w-prose text-sm leading-6 transition-colors duration-500 ${
                        current ? "text-muted" : "text-muted/70"
                      }`}
                    >
                      {item.description}
                    </p>
                  </li>
                )
              })}
            </ol>
            <button
              type="button"
              onClick={() => lightbox.open(0)}
              className="draw-line mt-6 inline-block text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Open the full-size homepage
            </button>
          </div>

          <div className="min-[900px]:col-span-7">
            <BrowserFrame url={urlLabel} className="rounded-2xl md:rounded-3xl">
              <div
                ref={frame}
                style={imageHeight ? { maxHeight: imageHeight } : undefined}
                className={
                  scrub
                    ? "relative h-[75svh] overflow-hidden"
                    : "max-h-[70svh] overflow-y-auto overscroll-contain"
                }
              >
                {scrub ? (
                  <motion.div style={{ y: imageY }} className="will-change-transform">
                    <SmoothImage
                      src={fullHomepage.src}
                      alt={fullHomepage.alt}
                      width={fullHomepage.width}
                      height={fullHomepage.height}
                      sizes="(min-width: 1344px) 640px, 55vw"
                      className="h-auto w-full"
                    />
                  </motion.div>
                ) : (
                  <SmoothImage
                    src={fullHomepage.src}
                    alt={fullHomepage.alt}
                    width={fullHomepage.width}
                    height={fullHomepage.height}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="h-auto w-full"
                  />
                )}
              </div>
            </BrowserFrame>
          </div>
        </div>
      </div>
      <ImageLightbox
        images={[{ ...fullHomepage, caption: "The complete homepage" }]}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.open}
        variant="page"
      />
    </section>
  )
}
