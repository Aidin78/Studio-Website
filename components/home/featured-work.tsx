"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import Link from "next/link"
import { useRef } from "react"
import { Container } from "@/components/container"
import { Reveal, ease } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { RollText } from "@/components/ui/roll-text"
import { SmoothImage } from "@/components/ui/smooth-image"
import { site } from "@/content/site"

type Project = (typeof site.featured.projects)[number]

function ProjectCard({
  project,
  index,
  column,
}: {
  project: Project
  index: number
  column: number
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"])

  return (
    <motion.article
      ref={ref}
      className="group"
      initial={reduce ? false : { opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0 : 1.3, delay: reduce ? 0 : column * 0.12, ease }}
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor="View"
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
      >
        <motion.div
          className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]"
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 20px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : column * 0.12 + 0.05, ease }}
        >
          <div className="absolute inset-0 overflow-hidden bg-ink-2 [clip-path:inset(0%_round_20px)] transition-[clip-path] duration-[900ms] ease-out-expo group-hover:[clip-path:inset(2.5%_round_32px)]">
            <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={{ y: drift }}>
              <div className="absolute inset-0 scale-[1.02] transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.09]">
                <SmoothImage
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
          </div>
          <span className="absolute top-6 right-6 grid size-12 scale-50 place-items-center rounded-full bg-paper text-ink opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover:scale-100 group-hover:rotate-45 group-hover:opacity-100">
            ↑
          </span>
          <span className="absolute bottom-6 left-6 rounded-full bg-ink/75 px-3 py-1.5 text-sm tracking-[0.08em] text-paper uppercase backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </motion.div>

        <div className="roll-trigger mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 text-sm tracking-[0.02em] text-muted">
              {project.tags.map((tag, tagIndex) => (
                <span key={tag} className="flex items-center gap-2">
                  {tagIndex > 0 ? <span className="size-1 rounded-full bg-ink/25" /> : null}
                  {tag}
                </span>
              ))}
            </p>
            <h3 className="mt-3 font-serif text-[clamp(1.8rem,2.6vw,2.6rem)] leading-none tracking-[-0.035em]">
              <RollText text={project.title} />
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-6 text-muted">{project.outcome}</p>
          </div>
          <span className="shrink-0 pt-0.5 text-right text-sm leading-5 text-muted">{project.businessType}</span>
        </div>
      </Link>
    </motion.article>
  )
}

export function FeaturedWork() {
  const { featured } = site
  const columns = [
    featured.projects.filter((_, index) => index % 2 === 0),
    featured.projects.filter((_, index) => index % 2 === 1),
  ]
  const grid = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: grid, offset: ["start end", "end start"] })
  const offset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80])

  return (
    <section id={featured.id} data-header="light" aria-labelledby="work-title" className="relative bg-paper">
      <Container className="pt-28 pb-28 md:pt-36 md:pb-40">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                {featured.eyebrow}
              </p>
            </Reveal>
            <LineReveal
              id="work-title"
              text={featured.title}
              className="mt-5 max-w-[14ch] font-serif text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.95] font-light tracking-[-0.045em]"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.15} y={24}>
            <p className="text-base leading-7 text-muted">{featured.lede}</p>
            <TextLink href={featured.more.href} className="mt-6">
              {featured.more.label}
            </TextLink>
          </Reveal>
        </div>

        <div ref={grid} className="mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-8 lg:gap-x-12">
          {columns.map((column, columnIndex) => (
            <motion.div
              key={columnIndex}
              className={`flex flex-col gap-16 md:gap-24 ${columnIndex === 1 ? "md:pt-40" : ""}`}
              style={columnIndex === 1 ? { y: offset } : undefined}
            >
              {column.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={featured.projects.indexOf(project)}
                  column={columnIndex}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
