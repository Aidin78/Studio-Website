import { Reveal } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { SmoothImage } from "@/components/ui/smooth-image"
import { BrowserFrame } from "@/components/work/case-study/browser-frame"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type BackOfficeProps = {
  backOffice: NonNullable<WorkCaseStudy["backOffice"]>
  urlLabel: string
}

/** A short look behind the public site: one large screen and up to two beside it. */
export function BackOffice({ backOffice, urlLabel }: BackOfficeProps) {
  const { statement, description, note, screens } = backOffice
  const [lead, ...rest] = screens.slice(0, 3)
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
            <BackOfficeScreen screen={lead} urlLabel={urlLabel} sizes="(min-width: 1344px) 740px, (min-width: 1024px) 58vw, 92vw" />
          </li>
          {rest.map((screen) => (
            <li key={screen.src}>
              <BackOfficeScreen screen={screen} urlLabel={urlLabel} sizes="(min-width: 1344px) 460px, (min-width: 1024px) 36vw, 92vw" />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-paper/45">{note}</p>
      </div>
    </section>
  )
}

function BackOfficeScreen({
  screen,
  urlLabel,
  sizes,
}: {
  screen: NonNullable<WorkCaseStudy["backOffice"]>["screens"][number]
  urlLabel: string
  sizes: string
}) {
  return (
    <Reveal y={32}>
      <a
        href={screen.src}
        target="_blank"
        rel="noopener"
        data-cursor="View"
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <figure>
          <BrowserFrame
            url={urlLabel}
            className="rounded-2xl transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 md:rounded-3xl"
          >
            <SmoothImage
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
              ↗
            </span>
          </figcaption>
        </figure>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Reveal>
  )
}
