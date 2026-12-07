"use client"

import { Reveal } from "@/components/home/reveal"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type ResultTechProps = {
  outcome: string
  implementation: WorkCaseStudy["implementation"]
}

export function ResultTech({ outcome, implementation }: ResultTechProps) {
  return (
    <section data-header="light" aria-labelledby="case-result-title" className="bg-paper py-20 md:py-28">
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <div className="grid gap-12 border-b border-line pb-16 md:grid-cols-12 md:gap-10 md:pb-20">
          <h2
            id="case-result-title"
            className="font-serif text-3xl tracking-[-0.03em] md:col-span-3 md:text-4xl"
          >
            The result
          </h2>
          <Reveal className="md:col-span-8 md:col-start-5">
            <p className="font-serif text-[clamp(1.4rem,2.8vw,2.25rem)] leading-[1.25] font-light tracking-[-0.03em] text-ink/85">
              {outcome}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-10">
          <h2 id="case-tech-title" className="font-serif text-3xl tracking-[-0.03em] md:col-span-3 md:text-4xl">
            Technology
          </h2>
          <ul className="divide-y divide-line md:col-span-8 md:col-start-5" aria-labelledby="case-tech-title">
            {implementation.map(({ technology, purpose }) => (
              <li key={technology} className="case-study-tech-row group relative py-5 first:pt-0 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 bg-ink transition-[width] duration-700 ease-out-expo group-hover:w-full"
                />
                <div className="grid gap-2 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <p className="text-sm font-medium">{technology}</p>
                  <p className="text-sm leading-6 text-muted">{purpose}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
