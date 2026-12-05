"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react"
import { useRef, useState } from "react"
import { Container } from "@/components/container"
import { Reveal, ease } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { site } from "@/content/site"

type Project = (typeof site.featured.projects)[number]

function PhonePreview({ project }: { project: Project }) {
  return (
    <div className="absolute right-[5%] -bottom-[11%] z-10 w-[21%] min-w-[92px] max-w-[190px] rotate-[5deg] overflow-hidden rounded-[1.4rem] border-[3px] border-ink-2 bg-ink shadow-[0_24px_70px_rgba(0,0,0,0.42)] md:right-[4%] md:-bottom-[12%] md:rounded-[1.8rem] md:border-4">
      <div className="relative aspect-[0.48]">
        <Image
          src={project.mobileImage}
          alt={`${project.title} project on mobile`}
          fill
          sizes="(min-width: 768px) 18vw, 23vw"
          className="object-cover object-top"
        />
      </div>
      <span className="absolute top-1 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-ink/70 md:top-1.5 md:w-8" />
    </div>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative mx-3 mt-4 mb-8 md:mx-0 md:mt-0 md:mb-0">
      <div className="relative aspect-[1.25] overflow-hidden rounded-[1.1rem] border border-ink/10 bg-paper-2 shadow-[0_30px_90px_rgba(13,15,17,0.18)] md:aspect-[1.28] md:rounded-[1.6rem]">
        <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-ink/10 bg-white/80 px-3 backdrop-blur md:h-10 md:px-4">
          <span className="size-1.5 rounded-full bg-ink/20 md:size-2" />
          <span className="size-1.5 rounded-full bg-ink/20 md:size-2" />
          <span className="size-1.5 rounded-full bg-ink/20 md:size-2" />
          <span className="ml-2 truncate rounded-full bg-ink/5 px-3 py-1 text-[9px] text-muted md:ml-4 md:min-w-40 md:text-[10px]">{project.title}</span>
        </div>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 58vw, 92vw"
          className="object-cover object-top pt-8 md:pt-10"
        />
      </div>
      <PhonePreview project={project} />
      <div aria-hidden="true" className="absolute -right-4 -bottom-6 -z-10 size-24 rounded-full border border-accent/50 md:-right-8 md:-bottom-10 md:size-40" />
    </div>
  )
}

function MobileProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article id={`project-mobile-${project.slug}`} className="w-[86vw] max-w-[520px] shrink-0 snap-center scroll-mx-5">
      <div className="relative aspect-[1.12] overflow-hidden rounded-[1.25rem] bg-paper-2">
        <Image src={project.image} alt={project.imageAlt} fill sizes="86vw" className="object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/75 to-transparent p-5 pt-16 text-paper">
          <span className="text-xs tracking-[0.14em] uppercase">{project.businessType}</span>
          <span className="font-serif text-3xl">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="absolute right-4 bottom-4 w-[23%] overflow-hidden rounded-[1.1rem] border-[3px] border-ink bg-ink shadow-xl">
          <div className="relative aspect-[0.48]">
            <Image src={project.mobileImage} alt={`${project.title} shown on mobile`} fill sizes="22vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <p className="text-xs tracking-[0.14em] text-muted uppercase">{project.tags.join(" · ")}</p>
          <h3 className="mt-2 font-serif text-3xl tracking-[-0.03em]">{project.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">{project.outcome}</p>
        </div>
        <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} project`} className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 text-xl transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4">
          ↗
        </Link>
      </div>
    </article>
  )
}

export function ProjectReel() {
  const { featured, intro } = site
  const track = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.25 })

  useMotionValueEvent(progress, "change", (value) => {
    const index = Math.min(featured.projects.length - 1, Math.round(value * (featured.projects.length - 1)))
    setActive(index)
  })

  const navigateTo = (index: number) => {
    const element = track.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const range = Math.max(0, element.offsetHeight - window.innerHeight)
    const target = window.scrollY + rect.top + range * (index / (featured.projects.length - 1))
    if (window.__lenis) window.__lenis.scrollTo(target, { duration: reducedMotion ? 0 : 1.15 })
    else window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" })
  }

  return (
    <section id={intro.id} data-header="light" aria-labelledby="work-title" className="relative bg-paper">
      <Container className="pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-3" y={16}>
            <p className="flex items-start gap-3 text-sm leading-6 font-medium">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{intro.kicker[0]}<br />{intro.kicker[1]}</span>
            </p>
          </Reveal>
          <div id={featured.id} className="md:col-span-9">
            <p className="flex items-center gap-3 text-sm font-medium">
              <span className="size-1.5 rounded-full bg-accent" />
              {featured.eyebrow}
            </p>
            <h2 id="work-title" className="mt-4 max-w-[13ch] font-serif text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[0.95] font-light tracking-[-0.045em]">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">{featured.lede}</p>
          </div>
        </div>
      </Container>

      <div ref={track} className={reducedMotion ? "hidden" : "relative hidden h-[240svh] lg:block"}>
        <div className="sticky top-0 flex h-svh items-center overflow-hidden bg-ink text-paper">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--paper)_1px,transparent_1px),linear-gradient(90deg,var(--paper)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_55%_45%,#000_0%,transparent_72%)]" />
          <Container className="relative z-10 w-full py-10">
            <div className="mb-7 flex items-center justify-between gap-6 md:mb-10">
              <div className="flex items-center gap-4 text-xs tracking-[0.12em] text-paper/65 uppercase">
                <span>Selected projects</span><span className="h-px w-12 bg-paper/20" /><span>Scroll to explore</span>
              </div>
              <span className="font-serif text-2xl text-paper/60">{String(active + 1).padStart(2, "0")} <span className="text-sm">/ {String(featured.projects.length).padStart(2, "0")}</span></span>
            </div>
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                {featured.projects.map((project, index) => (
                  <motion.div
                    key={project.slug}
                    initial={false}
                    animate={{ opacity: index === active ? 1 : 0, y: index === active ? 0 : 12, filter: index === active ? "blur(0px)" : "blur(4px)" }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, ease }}
                    className={index === active ? "relative" : "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"}
                    aria-hidden={index !== active}
                    inert={index !== active}
                  >
                    <p className="text-xs tracking-[0.14em] text-accent uppercase">{project.businessType}</p>
                    <h3 className="mt-4 font-serif text-[clamp(2.8rem,5vw,5.25rem)] leading-[0.95] tracking-[-0.045em]">{project.title}</h3>
                    <p className="mt-5 max-w-sm text-base leading-7 text-paper/65">{project.outcome}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => <span key={tag} className="rounded-full border border-paper/20 px-3 py-1.5 text-xs text-paper/70">{tag}</span>)}
                    </div>
                    <TextLink href={`/work/${project.slug}`} className="mt-8 text-paper">View project</TextLink>
                  </motion.div>
                ))}
              </div>
              <div className="md:col-span-8 md:col-start-5">
                {featured.projects.map((project, index) => (
                  <motion.div
                    key={project.slug}
                    initial={false}
                    animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 0.975, y: index === active ? 0 : 12 }}
                    transition={{ duration: reducedMotion ? 0 : 0.55, ease }}
                    className={index === active ? "relative" : "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"}
                    aria-hidden={index !== active}
                    inert={index !== active}
                  >
                    <ProjectVisual project={project} />
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex items-center gap-5 md:mt-10">
              <div className="relative h-px flex-1 overflow-hidden bg-paper/20">
                <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-accent" style={{ scaleX: progress }} />
              </div>
              <div className="flex gap-2">
                {featured.projects.map((project, index) => (
                  <button key={project.slug} type="button" onClick={() => navigateTo(index)} aria-label={`Show project ${index + 1}: ${project.title}`} aria-current={active === index ? "step" : undefined} className={`grid size-9 place-items-center rounded-full border text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${active === index ? "border-accent bg-accent text-ink" : "border-paper/20 text-paper/60 hover:border-paper/60 hover:text-paper"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>

      <div className={reducedMotion ? "block" : "block lg:hidden"}>
        <div className="bg-ink py-10 text-paper md:py-14">
          <div className="mb-6 flex items-center justify-between px-5 text-xs tracking-[0.12em] text-paper/60 uppercase">
            <span>Swipe through the work</span><span>01 — 03</span>
          </div>
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featured.projects.map((project, index) => <MobileProjectCard key={project.slug} project={project} index={index} />)}
          </div>
          <div className="mt-5 flex justify-center gap-2">
            {featured.projects.map((project, index) => (
              <a key={project.slug} href={`#project-mobile-${project.slug}`} aria-label={`Go to ${project.title}`} className="h-1 w-8 rounded-full bg-paper/30 transition-colors hover:bg-accent focus-visible:bg-accent" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
