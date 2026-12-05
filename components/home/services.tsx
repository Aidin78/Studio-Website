"use client"

import { motion } from "motion/react"
import { Container } from "@/components/container"
import { Reveal, ease } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { services } = site

export function Services() {
  return (
    <section id={services.id} data-header="light" aria-labelledby="services-title" className="relative bg-paper">
      <Container className="pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-3" y={16}>
            <p className="flex items-center gap-3 text-sm font-medium">
              <span className="size-1.5 rounded-full bg-accent" />
              {services.eyebrow}
            </p>
          </Reveal>
          <LineReveal
            id="services-title"
            text={services.title}
            className="font-serif text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[0.98] font-light tracking-[-0.045em] md:col-span-9"
          />
        </div>

        <ol className="mt-16 md:mt-24">
          {services.items.map((item, index) => (
            <motion.li
              key={item.number}
              className="group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, delay: index * 0.08, ease }}
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: index * 0.08, ease }}
              />
              <div className="relative isolate overflow-hidden rounded-none transition-[border-radius] duration-700 ease-out-expo group-hover:rounded-2xl">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-[750ms] ease-out-expo group-hover:scale-y-100"
                />
                <div className="grid gap-4 py-9 transition-[color,padding] duration-700 ease-out-expo group-hover:text-paper md:grid-cols-12 md:items-start md:gap-6 md:py-11 md:group-hover:px-8">
                  <span className="text-sm text-muted tabular-nums transition-colors duration-500 group-hover:text-accent md:col-span-1 md:pt-3">
                    {item.number}
                  </span>
                  <div className="md:col-span-5">
                    <h3 className="font-serif text-[clamp(1.9rem,3.2vw,3rem)] leading-none font-light tracking-[-0.04em] transition-transform duration-700 ease-out-expo md:group-hover:translate-x-3">
                      {item.title}
                    </h3>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors duration-500 group-hover:border-line-dark group-hover:text-paper/80"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="max-w-md text-[15px] leading-6 text-muted transition-colors duration-500 group-hover:text-paper/70 md:col-span-4 md:pt-2">
                    {item.text}
                  </p>
                  <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-lg transition-[transform,background-color,color,border-color] duration-700 ease-out-expo group-hover:-rotate-45 group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
                    >
                      →
                    </span>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
        <Reveal className="mt-10" y={20}>
          <p className="max-w-xl text-sm leading-6 text-muted">{services.note}</p>
        </Reveal>
      </Container>
    </section>
  )
}
