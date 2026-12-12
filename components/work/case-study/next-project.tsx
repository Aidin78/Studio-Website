"use client"

import Link from "next/link"
import { RollText } from "@/components/ui/roll-text"
import { SmoothImage } from "@/components/ui/smooth-image"
import { archive, getWorkEntry, getWorkSlug } from "@/content/site"

type NextProjectProps = {
  currentSlug: string
}

export function NextProject({ currentSlug }: NextProjectProps) {
  const index = archive.findIndex((project) => getWorkSlug(project.title) === currentSlug)
  const nextArchive = archive[(index >= 0 ? index + 1 : 0) % archive.length]
  const nextSlug = getWorkSlug(nextArchive.title)
  const next = getWorkEntry(nextSlug)

  if (!next) return null

  return (
    <section data-header="dark" aria-labelledby="next-project-title" className="bg-ink text-paper">
      <Link
        href={`/work/${next.slug}`}
        data-cursor="Next"
        className="case-study-next group relative flex min-h-[80svh] items-end overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-8px]"
      >
        <div className="absolute inset-0">
          <SmoothImage
            src={next.image}
            alt=""
            fill
            sizes="100vw"
            tone="ink"
            className="object-cover opacity-45 transition-[scale,opacity] duration-1000 ease-out-expo group-hover:scale-105 group-hover:opacity-70"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 py-16 md:px-10 md:py-24">
          <p className="text-sm font-medium text-paper/55">Next project</p>
          <h2
            id="next-project-title"
            className="roll-trigger mt-4 font-serif text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-light tracking-[-0.05em]"
          >
            <RollText text={next.title} />
          </h2>
          <p className="mt-4 text-base text-paper/65 md:text-lg">{next.businessType}</p>
        </div>
      </Link>
    </section>
  )
}
