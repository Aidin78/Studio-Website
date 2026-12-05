"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { Fragment, useRef } from "react"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { support } = site

/** A row of words that slides sideways with the page scroll. */
function ScrollBand({ direction, outline }: { direction: 1 | -1; outline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const x = useTransform(scrollYProgress, [0, 1], direction === 1 ? ["-30%", "0%"] : ["0%", "-30%"])
  const words = [...support.marquee, ...support.marquee, ...support.marquee]

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden">
      <motion.p
        style={{ x }}
        className={`flex w-max items-center gap-[0.3em] font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[1.05] font-light tracking-[-0.05em] whitespace-nowrap will-change-transform ${
          outline ? "text-outline text-paper/40" : "text-paper"
        }`}
      >
        {words.map((word, index) => (
          <Fragment key={index}>
            <span>{word}</span>
            <span className="inline-block size-[0.14em] rounded-full bg-accent" />
          </Fragment>
        ))}
      </motion.p>
    </div>
  )
}

export function Support() {
  return (
    <section id={support.id} data-header="dark" aria-labelledby="support-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="pt-24 md:pt-32">
        <ScrollBand direction={1} />
        <ScrollBand direction={-1} outline />
      </div>
      <Container className="grid gap-12 pt-20 pb-28 md:grid-cols-12 md:pt-28 md:pb-36">
        <div className="md:col-span-6">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-sm font-medium text-paper/70">
              <span className="size-1.5 rounded-full bg-accent" />
              {support.eyebrow}
            </p>
          </Reveal>
          <LineReveal
            id="support-title"
            text={support.title}
            className="mt-5 max-w-[15ch] font-serif text-[clamp(2.3rem,4.4vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em]"
          />
        </div>
        <div className="grid gap-8 self-end text-lg leading-8 text-paper/70 md:col-span-5 md:col-start-8">
          {support.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.12} y={30}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
