"use client"

import { motion } from "motion/react"
import type { PointerEvent } from "react"
import { Container } from "@/components/container"
import { ease } from "@/components/home/reveal"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { audiences } = site

/** Card that tilts a little toward the pointer and lights where it points. */
function onMove(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") {
    return
  }
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  card.style.setProperty("--x", `${x * 100}%`)
  card.style.setProperty("--y", `${y * 100}%`)
  card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`
}

function onLeave(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.transform = ""
}

export function Audiences() {
  return (
    <section id={audiences.id} data-header="light" aria-labelledby="who-title" className="relative bg-paper-2">
      <Container className="py-28 md:py-36">
        <LineReveal
          id="who-title"
          text={audiences.title}
          className="max-w-[18ch] font-serif text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em]"
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.items.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, delay: index * 0.09, ease }}
            >
              <div
                className="spotlight group flex h-full min-h-72 flex-col justify-between rounded-2xl border border-line bg-paper p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:border-ink/20 hover:shadow-[0_30px_60px_rgba(13,15,17,0.08)]"
                onPointerMove={onMove}
                onPointerLeave={onLeave}
              >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="size-2 rounded-full bg-ink/15 transition-[background-color,transform] duration-500 group-hover:scale-150 group-hover:bg-accent" />
              </div>
              <div>
                <h3 className="font-serif text-2xl leading-tight tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
