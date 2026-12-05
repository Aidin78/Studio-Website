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
      <Container className="relative z-10 grid min-h-svh items-end gap-12 pt-32 pb-14 md:grid-cols-[minmax(0,1.05fr)_minmax(260px,0.65fr)] md:items-center md:gap-16 md:pt-36 md:pb-20">
        <div>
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
        </div>
        <motion.div
          className="relative hidden aspect-[4/5] max-w-sm justify-self-end md:block"
          initial={reduce ? false : { opacity: 0, y: 30, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: reduce ? 0 : 1, delay: copyDelay + 0.25, ease }}
        >
          <div className="absolute -inset-5 rounded-[2rem] border border-white/15" />
          <div className="relative h-full overflow-hidden rounded-[1.4rem] border border-white/20 bg-[#162b30] p-3 shadow-[0_35px_80px_rgba(0,0,0,0.4)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/krets.jpg" alt="Selected AStudio project preview" className="h-full w-full rounded-[1rem] object-cover object-top opacity-90" />
            <div className="absolute inset-x-7 bottom-7 rounded-xl border border-white/20 bg-[#071018]/80 p-4 backdrop-blur-md">
              <p className="text-[10px] font-medium tracking-[0.18em] text-[#9cf7c8] uppercase">Selected work / 01</p>
              <p className="mt-2 font-serif text-2xl">Krets, Stockholm</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
