import { SmoothImage } from "@/components/ui/smooth-image"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type ScreensGalleryProps = {
  screens: WorkCaseStudy["screens"]
}

export function ScreensGallery({ screens }: ScreensGalleryProps) {
  if (screens.length === 0) return null

  return (
    <section
      data-header="light"
      aria-labelledby="case-screens-title"
      className="bg-paper pb-20 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <h2 id="case-screens-title" className="font-serif text-3xl tracking-[-0.03em] md:text-4xl">
          Selected screens
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 md:gap-6">
          {screens.map((screen, index) => (
            <li
              key={`${screen.src}-${screen.caption}`}
              className={index === 0 && screens.length > 1 ? "sm:col-span-2" : undefined}
            >
              <a
                href={screen.src}
                target="_blank"
                rel="noopener"
                data-cursor="View"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <figure>
                  <div className="overflow-hidden rounded-2xl bg-ink-2 transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.015] md:rounded-3xl">
                    <SmoothImage
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      sizes={
                        index === 0 && screens.length > 1
                          ? "(min-width: 1344px) 1184px, 92vw"
                          : "(min-width: 1344px) 580px, (min-width: 640px) 46vw, 92vw"
                      }
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted">
                    <span>{screen.caption}</span>
                    <span aria-hidden="true" className="shrink-0">
                      ↗
                    </span>
                  </figcaption>
                </figure>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
