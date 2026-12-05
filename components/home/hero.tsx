"use client"

import { motion, useReducedMotion } from "motion/react"
import { Container } from "@/components/container"
import { SmokeField } from "@/components/home/smoke-field"
import { WordReveal } from "@/components/home/word-reveal"
import { site } from "@/content/site"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const wordCount = site.hero.title.split(" ").length
  const copyDelay = reduce ? 0 : 0.2 + wordCount * 0.045

  return (
    <section
      aria-labelledby="hero-title"
      className="relative min-h-svh overflow-hidden bg-[#071018] text-white"
    >
      <SmokeField />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(7,16,24,0.2)_55%,rgba(7,16,24,0.72)_100%)]" />
      <Container className="relative z-10 flex min-h-svh flex-col justify-end pt-32 pb-16 md:pt-40 md:pb-20">
        <motion.p
          className="text-sm font-medium tracking-[0.18em] text-[#7ddec8] uppercase"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: copyDelay, ease }}
        >
          {site.hero.eyebrow}
        </motion.p>
        <WordReveal
          id="hero-title"
          text={site.hero.title}
          className="mt-5 max-w-5xl font-serif text-[clamp(2.7rem,6.2vw,5.6rem)] leading-[0.96] tracking-[-0.04em]"
        />
        <motion.p
          className="mt-8 max-w-[640px] text-lg leading-8 text-white/78 md:text-xl md:leading-9"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: copyDelay + 0.15, ease }}
        >
          {site.hero.ledeBefore}
          <span className="text-[#ff8fb3]">{site.hero.ledeAccent}</span>
          {site.hero.ledeMiddle}
          <span className="text-[#ff8fb3]">{site.hero.ledeAccentAfter}</span>
          {site.hero.ledeAfter}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap items-center gap-6"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, delay: copyDelay + 0.28, ease }}
        >
          <a
            href={site.cta.href}
            className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-[#071018] transition-colors hover:bg-[#d9fff4]"
          >
            {site.cta.label}
          </a>
          <a
            href={site.hero.secondaryCta.href}
            className="text-lg text-white underline-offset-4 hover:underline"
          >
            {site.hero.secondaryCta.label}
          </a>
        </motion.div>
      </Container>
    </section>
  )
}
