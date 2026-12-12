"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import { ImageLightbox, useImageLightbox } from "@/components/work/case-study/image-lightbox"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type Photo = WorkCaseStudy["photos"][number]

function PhotoCard({ photo, hidden = false, onOpen }: { photo: Photo; hidden?: boolean; onOpen?: () => void }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="group relative h-[clamp(12rem,24vw,22rem)] shrink-0 rounded-2xl"
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <div className="h-full overflow-hidden rounded-2xl">
        <SmoothImage
          tone="ink"
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 768px) 28vw, 70vw"
          className={`h-full w-full object-cover ${hidden ? "" : "transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"}`}
        />
      </div>
      {onOpen ? (
        <button
          type="button"
          data-cursor="View"
          aria-label={`View ${photo.alt}`}
          onClick={onOpen}
          tabIndex={hidden ? -1 : undefined}
          className="absolute inset-0"
        />
      ) : null}
    </figure>
  )
}

type PhotoMarqueeProps = {
  photos: WorkCaseStudy["photos"]
  title?: string
}

function MarqueeRow({
  photos,
  x,
  reverse,
  onOpen,
}: {
  photos: WorkCaseStudy["photos"]
  x: ReturnType<typeof useTransform<number, string>>
  reverse?: boolean
  onOpen: (src: string) => void
}) {
  const items = reverse ? [...photos].reverse() : photos

  return (
    <motion.div style={{ x }} className="flex w-max gap-4 will-change-transform md:gap-5">
      {[0, 1].map((copy) =>
        items.map((photo) => (
          <PhotoCard
            key={`${copy}-${photo.src}`}
            photo={photo}
            hidden={copy === 1}
            onOpen={() => onOpen(photo.src)}
          />
        )),
      )}
    </motion.div>
  )
}

export function PhotoMarquee({ photos, title = "The studio’s own photography carries the site." }: PhotoMarqueeProps) {
  const section = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const lightbox = useImageLightbox()
  const openPhoto = (src: string) => {
    const index = photos.findIndex((photo) => photo.src === src)
    if (index >= 0) lightbox.open(index)
  }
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
                <PhotoCard key={photo.src} photo={photo} onOpen={() => openPhoto(photo.src)} />
              ))}
            </div>
            <div className="flex gap-4 overflow-x-auto px-5 md:gap-5 md:px-10">
              {rowB.map((photo) => (
                <PhotoCard key={photo.src} photo={photo} onOpen={() => openPhoto(photo.src)} />
              ))}
            </div>
          </>
        ) : (
          <>
            <MarqueeRow photos={rowA} x={xA} onOpen={openPhoto} />
            <MarqueeRow photos={rowB} x={xB} reverse onOpen={openPhoto} />
          </>
        )}
      </div>
      <ImageLightbox
        images={photos.map((photo) => ({ ...photo, caption: photo.alt }))}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.open}
      />
    </section>
  )
}
