"use client"

import Link from "next/link"
import { LineReveal } from "@/components/ui/line-reveal"
import { Magnetic } from "@/components/ui/magnetic"
import { RollText } from "@/components/ui/roll-text"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type CaseStudyHeroProps = {
  caseStudy: WorkCaseStudy
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  const { title, summary, industry, client, year, location, services, live, launchNote } = caseStudy

  return (
    <section
      data-header="dark"
      aria-labelledby="case-study-title"
      className="case-study-hero relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-paper"
    >
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="draw-line text-sm font-medium text-paper/70 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            ← All work
          </Link>
          <p className="flex items-center gap-3 text-sm font-medium text-paper/60">
            <span className="size-1.5 rounded-full bg-accent" />
            Case study — {industry}
          </p>
        </div>

        <LineReveal
          id="case-study-title"
          as="h1"
          text={title}
          trigger="mount"
          className="mt-10 max-w-[14ch] font-serif text-[clamp(3.5rem,14vw,10rem)] leading-[0.88] font-light tracking-[-0.05em]"
        />

        <div className="mt-10 grid gap-10 border-t border-line-dark pt-8 md:mt-14 md:grid-cols-12 md:gap-8 md:pt-10">
          <p className="max-w-2xl text-[clamp(1.05rem,2.2vw,1.45rem)] leading-relaxed text-paper/70 md:col-span-7">
            {summary}
          </p>

          <dl className="grid gap-4 text-sm md:col-span-4 md:col-start-9">
            <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line-dark pb-3">
              <dt className="text-paper/45">Client</dt>
              <dd>{client}</dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line-dark pb-3">
              <dt className="text-paper/45">Year</dt>
              <dd>{year}</dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-line-dark pb-3">
              <dt className="text-paper/45">Location</dt>
              <dd>{location}</dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-3">
              <dt className="text-paper/45">Services</dt>
              <dd>{services.join(" · ")}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6 md:mt-12">
          {live ? (
            <Magnetic>
              <a
                href={live.url}
                target="_blank"
                rel="noopener"
                className="roll-trigger inline-flex min-h-12 items-center rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <RollText text="Visit website ↗" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Magnetic>
          ) : (
            <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-paper/25 px-5 text-sm text-paper/75">
              <span className="case-study-pulse size-1.5 rounded-full bg-accent" />
              {launchNote ?? "Coming soon"}
            </span>
          )}
          <a
            href="#case-overview"
            className="draw-line text-sm font-medium text-paper/65 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
