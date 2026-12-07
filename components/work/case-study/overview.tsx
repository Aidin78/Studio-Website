import { LineReveal } from "@/components/ui/line-reveal"
import { Reveal } from "@/components/home/reveal"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type OverviewProps = {
  caseStudy: WorkCaseStudy
}

function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function CaseStudyOverview({ caseStudy }: OverviewProps) {
  const {
    statement,
    client,
    industry,
    year,
    location,
    languages,
    services,
    stack,
    live,
    launchNote,
    brief,
    approach,
  } = caseStudy

  return (
    <section
      id="case-overview"
      data-header="light"
      aria-labelledby="case-overview-title"
      className="scroll-mt-24 bg-paper py-20 md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[84rem] gap-12 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <aside className="md:col-span-4 lg:col-span-3">
          <div className="md:sticky md:top-28">
            <h2 id="case-overview-title" className="font-serif text-3xl tracking-[-0.03em]">
              Overview
            </h2>
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="text-muted">Client</dt>
                <dd className="mt-1">{client}</dd>
              </div>
              <div>
                <dt className="text-muted">Industry</dt>
                <dd className="mt-1">{industry}</dd>
              </div>
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="mt-1">{year}</dd>
              </div>
              <div>
                <dt className="text-muted">Location</dt>
                <dd className="mt-1">{location}</dd>
              </div>
              <div>
                <dt className="text-muted">Languages</dt>
                <dd className="mt-1">{languages.join(" · ")}</dd>
              </div>
              <div>
                <dt className="text-muted">Services</dt>
                <dd>
                  <TagList items={services} />
                </dd>
              </div>
              <div>
                <dt className="text-muted">Stack</dt>
                <dd>
                  <TagList items={stack} />
                </dd>
              </div>
              <div>
                <dt className="text-muted">Website</dt>
                <dd className="mt-1">
                  {live ? (
                    <a
                      href={live.url}
                      target="_blank"
                      rel="noopener"
                      className="draw-line font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {live.label}
                      <span aria-hidden="true"> ↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-muted">
                      <span className="case-study-pulse size-1.5 rounded-full bg-accent" />
                      {launchNote ?? "Coming soon"}
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        <div className="md:col-span-8 md:col-start-5 lg:col-span-8 lg:col-start-5">
          <LineReveal
            text={statement}
            as="p"
            className="font-serif text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.15] font-light tracking-[-0.035em]"
          />

          <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-10">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">01</p>
              <h3 className="mt-3 font-serif text-2xl tracking-[-0.03em]">The brief</h3>
              <p className="mt-4 text-base leading-7 text-muted">{brief}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">02</p>
              <h3 className="mt-3 font-serif text-2xl tracking-[-0.03em]">The approach</h3>
              <p className="mt-4 text-base leading-7 text-muted">{approach}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
