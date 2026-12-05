"use client"

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { type PointerEvent, useRef } from "react"
import { Container } from "@/components/container"
import { ease } from "@/components/home/reveal"
import { StudioSculpture } from "@/components/home/studio-sculpture"
import { preloaderSkipped } from "@/components/preloader"
import { ButtonLink, TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { archive, site } from "@/content/site"

/** Matches the CSS preloader, so the headline rises as the curtain lifts. */
const INTRO = 0.35

export function Hero() {
  const { hero } = site
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const eased = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const still = reduce ?? false
  const copyY = useTransform(eased, [0, 1], ["0%", still ? "0%" : "-18%"])
  const copyOpacity = useTransform(eased, [0, 0.6], [1, still ? 1 : 0])
  const artY = useTransform(eased, [0, 1], ["0%", still ? "0%" : "22%"])
  const artScale = useTransform(eased, [0, 1], [1, still ? 1 : 1.18])
  const artOpacity = useTransform(eased, [0.15, 0.95], [1, still ? 1 : 0.15])

  const start = reduce ? 0 : preloaderSkipped() ? 0.1 : INTRO
  const words = hero.title.split(" ").length
  const after = start + 0.15 + words * 0.06
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: reduce ? 0 : 1.1, delay, ease },
  })

  // The glow follows the pointer through CSS variables, no re-render.
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--gx", `${((event.clientX - rect.left) / rect.width) * 100}%`)
    event.currentTarget.style.setProperty("--gy", `${((event.clientY - rect.top) / rect.height) * 100}%`)
  }

  return (
    <section
      ref={ref}
      id={site.intro.id}
      data-header="dark"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="hero relative isolate min-h-svh overflow-hidden bg-ink text-paper"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />

      <motion.div aria-hidden="true" className="hero-art pointer-events-none absolute inset-0 -z-10" style={{ y: artY, scale: artScale, opacity: artOpacity }}>
        <StudioSculpture delay={start} />
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="will-change-transform">
        <Container className="flex min-h-svh flex-col justify-end pt-36 pb-8 md:pb-10">
          <motion.p className="mb-7 flex items-center gap-3 text-sm font-medium tracking-[0.14em] text-paper/70 uppercase" {...rise(start)}>
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <LineReveal
            as="h1"
            id="hero-title"
            text={hero.title}
            italic={["run."]}
            trigger="mount"
            delay={start + 0.1}
            stagger={0.06}
            className="max-w-[13ch] text-balance font-serif text-[clamp(3.3rem,8.4vw,9rem)] leading-[0.9] font-light tracking-[-0.055em]"
          />

          <div className="relative mt-10 grid gap-8 pt-7 md:mt-14 md:grid-cols-[1fr_auto] md:items-end">
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-paper/25"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0 : 1.6, delay: after - 0.2, ease }}
            />
            <motion.p className="max-w-[40ch] text-base leading-relaxed text-paper/75 md:text-lg" {...rise(after)}>
              {hero.lede}
            </motion.p>
            <motion.div className="flex flex-wrap items-center gap-x-7 gap-y-4" {...rise(after + 0.1)}>
              <ButtonLink href={site.cta.href} tone="paper">{site.cta.label}</ButtonLink>
              <TextLink href={hero.secondaryCta.href} className="text-paper">{hero.secondaryCta.label}</TextLink>
            </motion.div>
          </div>

          <motion.div
            className="mt-10 flex items-center justify-between gap-6 text-xs tracking-[0.14em] text-paper/55 uppercase md:mt-14"
            {...rise(after + 0.25)}
          >
            <a href="#work" className="group flex items-center gap-4 transition-colors hover:text-paper">
              <span className="relative h-10 w-px overflow-hidden bg-line-dark">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_var(--ease-in-out)_infinite] bg-paper motion-reduce:animate-none" />
              </span>
              {hero.scrollHint}
            </a>
            <span className="hidden sm:inline">{archive.length} projects launched</span>
            <span className="hidden md:inline">Design · Build · Train · Support</span>
          </motion.div>
        </Container>
      </motion.div>
    </section>
  )
}
