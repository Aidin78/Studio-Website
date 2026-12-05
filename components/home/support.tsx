"use client"

import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { support } = site

export function Support() {
  return (
    <section id={support.id} data-header="dark" aria-labelledby="support-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="px-5 pt-20 md:px-10 md:pt-28">
        <p className="border-y border-line-dark py-4 text-sm font-medium tracking-[0.1em] text-paper/70 uppercase">
          {support.marquee.join(" · ")}
        </p>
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
