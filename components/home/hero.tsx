"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { Container } from "@/components/container"
import { ease } from "@/components/home/reveal"
import { SmokeField } from "@/components/home/smoke-field"
import { preloaderSkipped } from "@/components/preloader"
import { ButtonLink, TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

/** Matches the CSS preloader so the headline rises as the curtain lifts. */
const INTRO = 1.05

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])

  const start = reduce ? 0 : preloaderSkipped() ? 0.15 : INTRO
  const words = site.hero.title.split(" ").length
  const after = start + words * 0.045

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: reduce ? 0 : 1.1, delay, ease },
  })

  return (
    <section
      ref={ref}
      data-header="dark"
      aria-labelledby="hero-title"
      className="relative min-h-svh overflow-hidden bg-ink text-paper"
    >
      <SmokeField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_0%,rgba(13,15,17,0.25)_55%,rgba(13,15,17,0.85)_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(var(--paper)_1px,transparent_1px),linear-gradient(90deg,var(--paper)_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_at_50%_45%,#000_10%,transparent_70%)]" />

      <motion.div style={{ y, opacity, scale }} className="relative z-10 origin-top will-change-transform">
        <Container className="flex min-h-svh flex-col justify-end pt-32 pb-10 md:pb-14">
          <motion.p
            className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-paper/60 uppercase"
            {...rise(start)}
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {site.hero.eyebrow}
          </motion.p>

          <LineReveal
            as="h1"
            id="hero-title"
            text={site.hero.title}
            trigger="mount"
            delay={start + 0.05}
            stagger={0.045}
            className="mt-6 max-w-[15ch] font-serif text-[clamp(2.9rem,7.6vw,7.4rem)] leading-[0.92] font-light tracking-[-0.045em]"
          />

          <div className="mt-12 grid gap-8 border-t border-line-dark pt-8 md:mt-16 md:grid-cols-[1fr_auto] md:items-end">
            <motion.p className="max-w-md text-base leading-7 text-paper/70 md:text-lg md:leading-8" {...rise(after)}>
              {site.hero.lede}
            </motion.p>
            <motion.div className="flex flex-wrap items-center gap-6" {...rise(after + 0.1)}>
              <ButtonLink href={site.cta.href} tone="paper">
                {site.cta.label}
              </ButtonLink>
              <TextLink href={site.hero.secondaryCta.href} className="text-paper">
                {site.hero.secondaryCta.label}
              </TextLink>
            </motion.div>
          </div>

          <motion.div
            className="mt-10 hidden items-center gap-4 text-[11px] tracking-[0.22em] text-paper/45 uppercase md:flex"
            {...rise(after + 0.25)}
          >
            <span className="relative h-10 w-px overflow-hidden bg-line-dark">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_var(--ease-in-out)_infinite] bg-paper motion-reduce:animate-none" />
            </span>
            {site.hero.scrollHint}
          </motion.div>
        </Container>
      </motion.div>
    </section>
  )
}
