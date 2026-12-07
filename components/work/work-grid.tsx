"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/home/reveal"
import { SmoothImage } from "@/components/ui/smooth-image"

type WorkProject = {
  slug: string
  title: string
  businessType: string
  image: string
  imageAlt: string
  featured: boolean
}

const batchSize = 6

export function WorkGrid({ projects }: { projects: WorkProject[] }) {
  const [limit, setLimit] = useState(batchSize)
  const grid = useRef<HTMLUListElement>(null)
  const loadMore = useRef<HTMLDivElement>(null)
  const focusIndex = useRef<number | null>(null)
  const visibleCount = Math.min(limit, projects.length)
  const nextLimit = Math.min(visibleCount + batchSize, projects.length)

  useEffect(() => {
    const target = loadMore.current
    if (!target || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setLimit((current) => Math.max(current, nextLimit))
    }, { rootMargin: "0px 0px 240px 0px" })

    observer.observe(target)
    return () => observer.disconnect()
  }, [visibleCount, nextLimit])

  useEffect(() => {
    const index = focusIndex.current
    if (index === null || index >= visibleCount) return

    focusIndex.current = null
    grid.current?.children.item(index)?.querySelector("a")?.focus()
  }, [visibleCount])

  return (
    <>
      <ul ref={grid} id="work-projects" className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-24">
        {projects.slice(0, visibleCount).map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={(index % 3) * 0.1} y={60}>
              <Link
                href={`/work/${project.slug}`}
                data-cursor="View"
                className="group block scroll-mt-24 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-2">
                  <div className="absolute inset-0 transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.035]">
                    <SmoothImage
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl tracking-[-0.03em]">{project.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-muted">{project.businessType}</p>
                  </div>
                  <span className="mt-1 text-sm text-muted">{project.featured ? "Featured project" : "Project"}</span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <p role="status" className="sr-only">
        Showing {visibleCount} of {projects.length} projects
      </p>
      {visibleCount < projects.length && (
        <div ref={loadMore} className="relative h-px">
          <button
            type="button"
            aria-controls="work-projects"
            onClick={() => {
              focusIndex.current = visibleCount
              setLimit(nextLimit)
            }}
            className="sr-only focus-visible:not-sr-only focus-visible:mt-4 focus-visible:rounded-full focus-visible:bg-ink focus-visible:px-5 focus-visible:py-3 focus-visible:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            Load more projects
          </button>
        </div>
      )}
    </>
  )
}
