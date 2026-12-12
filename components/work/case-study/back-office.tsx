"use client"

import { Reveal } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { SmoothImage } from "@/components/ui/smooth-image"
import { BrowserFrame } from "@/components/work/case-study/browser-frame"
import { ImageLightbox, useImageLightbox } from "@/components/work/case-study/image-lightbox"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type BackOfficeProps = {
  backOffice: NonNullable<WorkCaseStudy["backOffice"]>
  urlLabel: string
}

/** A short look behind the public site: one large screen and up to two beside it. */
export function BackOffice({ backOffice, urlLabel }: BackOfficeProps) {
  const lightbox = useImageLightbox()
  const { statement, description, note, screens } = backOffice
  const shown = screens.slice(0, 3)
  const [lead, ...rest] = shown
  if (!lead) return null

  return (
    <section
      data-header="dark"
      aria-labelledby="case-back-office-title"
      className="bg-ink py-20 text-paper md:py-28"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-sm font-medium text-paper/60">
              <span className="size-1.5 rounded-full bg-accent" />
              Back office
            </p>
            <LineReveal
              id="case-back-office-title"
              text={statement}
              className="max-w-[18ch] font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.95] font-light tracking-[-0.045em]"
            />
          </div>
          <Reveal className="md:col-span-5">
            <p className="max-w-prose text-base leading-7 text-paper/65">{description}</p>
          </Reveal>
        </div>

        <ul className={`mt-12 grid gap-5 md:mt-16 md:gap-6 ${rest.length ? "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""}`}>
          <li className={rest.length > 1 ? "lg:row-span-2" : undefined}>
            <BackOfficeScreen
              screen={lead}
              urlLabel={urlLabel}
              sizes="(min-width: 1344px) 740px, (min-width: 1024px) 58vw, 92vw"
              onOpen={() => lightbox.open(0)}
            />
          </li>
          {rest.map((screen, index) => (
            <li key={screen.src}>
              <BackOfficeScreen
                screen={screen}
                urlLabel={urlLabel}
                sizes="(min-width: 1344px) 460px, (min-width: 1024px) 36vw, 92vw"
                onOpen={() => lightbox.open(index + 1)}
              />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-paper/45">{note}</p>
      </div>
      <ImageLightbox
        images={shown}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.open}
      />
    </section>
  )
}

function BackOfficeScreen({
  screen,
  urlLabel,
  sizes,
  onOpen,
}: {
  screen: NonNullable<WorkCaseStudy["backOffice"]>["screens"][number]
  urlLabel: string
  sizes: string
  onOpen: () => void
}) {
  return (
    <Reveal y={32}>
      <figure className="group relative">
        <BrowserFrame
          url={urlLabel}
          className="rounded-2xl transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 md:rounded-3xl"
        >
          <SmoothImage
            tone="ink"
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            sizes={sizes}
            className="h-auto w-full"
          />
        </BrowserFrame>
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-paper/55">
          <span>{screen.caption}</span>
          <span aria-hidden="true" className="shrink-0">
            View
          </span>
        </figcaption>
        <button
          type="button"
          data-cursor="View"
          aria-label={`View ${screen.caption}`}
          onClick={onOpen}
          className="absolute inset-0 rounded-3xl"
        />
      </figure>
    </Reveal>
  )
}
