"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import { useRef } from "react"
import { Container } from "@/components/container"
import { ease } from "@/components/home/reveal"
import { SmokeField } from "@/components/home/smoke-field"
import { preloaderSkipped } from "@/components/preloader"
import { ButtonLink, TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

/** Matches the CSS preloader so the headline rises as the curtain lifts. */
const INTRO = 0.2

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
        <Container className="grid min-h-svh items-center gap-10 pt-28 pb-10 md:grid-cols-12 md:gap-8 md:pt-32 md:pb-14">
          <div className="relative z-10 md:col-span-5">
            <motion.p
              className="flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-paper/70 uppercase md:text-sm"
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
              className="mt-5 max-w-[12ch] font-serif text-[clamp(2.65rem,5.1vw,5.5rem)] leading-[0.94] font-light tracking-[-0.045em]"
            />

            <motion.p className="mt-6 max-w-md text-[15px] leading-6 text-paper/70 md:mt-8 md:text-lg md:leading-8" {...rise(after)}>
              {site.hero.lede}
            </motion.p>
            <motion.div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4" {...rise(after + 0.1)}>
              <ButtonLink href={site.cta.href} tone="paper">
                {site.cta.label}
              </ButtonLink>
              <TextLink href={site.hero.secondaryCta.href} className="text-paper">
                {site.hero.secondaryCta.label}
              </TextLink>
            </motion.div>

            <motion.div
              className="mt-8 hidden items-center gap-4 text-xs tracking-[0.12em] text-paper/70 uppercase md:flex"
              {...rise(after + 0.25)}
            >
              <span className="relative h-8 w-px overflow-hidden bg-line-dark">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_var(--ease-in-out)_infinite] bg-paper motion-reduce:animate-none" />
              </span>
              {site.hero.scrollHint}
            </motion.div>
          </div>

          <motion.div
            className="relative md:col-span-7 md:col-start-6"
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduce ? 0 : 1.2, delay: after + 0.12, ease }}
          >
            <div className="relative aspect-[1.28] overflow-hidden rounded-[1.5rem] border border-paper/15 bg-ink-2 shadow-[0_35px_110px_rgba(0,0,0,0.42)] md:aspect-[1.12] md:rounded-[2rem]">
              <Image
                src="/work/cards/krets.webp"
                alt="Krets Tattoo website homepage displayed on desktop"
                fill
                preload
                sizes="(min-width: 768px) 58vw, 94vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-ink/5" />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/60 px-3 py-2 backdrop-blur-md md:top-5 md:left-5">
                <span className="size-1.5 rounded-full bg-accent" />
                <span className="text-[10px] tracking-[0.12em] text-paper/85 uppercase md:text-xs">Selected project · 01</span>
              </div>
            </div>

            <div className="absolute right-3 -bottom-8 w-[24%] min-w-[88px] max-w-[168px] rotate-[5deg] overflow-hidden rounded-[1.35rem] border-[3px] border-ink-2 bg-ink shadow-[0_24px_70px_rgba(0,0,0,0.55)] md:right-7 md:-bottom-10 md:w-[26%] md:rounded-[1.8rem] md:border-4">
              <div className="relative aspect-[0.48]">
                <Image
                  src="/work/krets-phone.jpg"
                  alt="Krets Tattoo website shown on a mobile phone"
                  fill
                  sizes="(min-width: 768px) 16vw, 24vw"
                  className="object-cover object-top"
                />
              </div>
              <span className="absolute top-1 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-ink/70 md:top-1.5 md:w-8" />
            </div>
            <span className="absolute -right-2 bottom-[12%] -z-10 size-20 rounded-full border border-accent/35 md:-right-7 md:size-32" />
          </motion.div>
        </Container>
      </motion.div>
    </section>
  )
}
