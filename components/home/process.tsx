"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { useRef } from "react"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { process } = site

export function Process() {
  const reduce = useReducedMotion()
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.6"] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <section id={process.id} data-header="light" aria-labelledby="process-title" className="relative bg-paper">
      <Container className="grid gap-14 pt-16 pb-28 md:grid-cols-12 md:pt-20 md:pb-36">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                {process.eyebrow}
              </p>
            </Reveal>
            <LineReveal
              id="process-title"
              text={process.title}
              className="mt-5 max-w-[14ch] font-serif text-[clamp(2.3rem,4.4vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em]"
            />
          </div>
        </div>

        <ol ref={list} className="relative md:col-span-6 md:col-start-7">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-line" />
          <motion.span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-ink"
            style={{ scaleY: reduce ? 1 : fill }}
          />
          {process.steps.map((step) => (
            <motion.li
              key={step.number}
              className="group relative grid grid-cols-[40px_1fr] gap-6 pb-14 last:pb-0"
              initial={{ opacity: 0.25 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "-35% 0px -45% 0px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="relative z-10 grid size-10 place-items-center rounded-full border border-line bg-paper text-xs tabular-nums transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:scale-110 group-hover:bg-ink group-hover:text-paper">
                {step.number}
              </span>
              <div className="pt-1.5">
                <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.4rem)] leading-none tracking-[-0.035em] transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-[15px] leading-6 text-muted">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
