"use client"

import { useRef } from "react"
import { Container } from "@/components/container"
import { site } from "@/content/site"

export function PhoneStory() {
  const railRef = useRef<HTMLDivElement>(null)
  const projects = site.work.projects.filter(
    (item): item is (typeof site.work.projects)[number] & { phone: string } =>
      "phone" in item,
  )

  function move(direction: number) {
    railRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" })
  }

  return (
    <section id="phone-work" aria-labelledby="phone-story-title" className="relative overflow-hidden bg-[#101c22] py-24 text-white md:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9cf7c8] uppercase">On every screen</p>
            <h2 id="phone-story-title" className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">A good idea should survive the small screen.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">We design the desktop view and the hand-held moment together. Scroll through a few of the phone stories below.</p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous phone project" onClick={() => move(-1)} className="grid size-12 place-items-center rounded-full border border-white/20 text-2xl transition-colors hover:border-[#9cf7c8] hover:text-[#9cf7c8]">←</button>
            <button type="button" aria-label="Next phone project" onClick={() => move(1)} className="grid size-12 place-items-center rounded-full border border-white/20 text-2xl transition-colors hover:border-[#9cf7c8] hover:text-[#9cf7c8]">→</button>
          </div>
        </div>
      </Container>
      <div ref={railRef} className="phone-rail mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1.25rem,calc((100vw-72rem)/2+2rem))] pb-5 md:gap-8">
        {projects.map((project, index) => (
          <article key={project.phone} className="group w-[min(74vw,270px)] shrink-0 snap-start md:w-[300px]">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#070d11] p-2 shadow-[0_30px_70px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:-translate-y-2">
              <div className="relative aspect-[9/18] overflow-hidden rounded-[1.55rem] bg-black">
                <span className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.phone} alt={`${project.title} mobile website`} className="h-full w-full object-cover object-top" draggable={false} />
              </div>
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#9cf7c8] uppercase">{project.businessType}</p>
                <h3 className="mt-2 font-serif text-3xl tracking-tight">{project.title}</h3>
              </div>
              <span className="font-serif text-3xl text-white/25">{String(index + 1).padStart(2, "0")}</span>
            </div>
          </article>
        ))}
      </div>
      <Container><p className="mt-5 text-sm text-white/40">Swipe or use the controls to explore the mobile work.</p></Container>
    </section>
  )
}
