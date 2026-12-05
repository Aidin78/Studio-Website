"use client"

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import Image from "next/image"
import { useEffect, useRef, useState, type PointerEvent } from "react"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { site } from "@/content/site"

const { intro } = site

/** One word whose ink fills in as its slice of the scroll range passes. */
function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <motion.span style={{ opacity, y }} className="inline-block will-change-[opacity,transform]">
      {word}&nbsp;
    </motion.span>
  )
}

function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const words = text.split(" ")

  if (reduce) {
    return (
      <p ref={ref}>
        {text}
      </p>
    )
  }

  return (
    <p ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = index / words.length
          return (
            <ScrollWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, Math.min(1, start + 2.5 / words.length)]}
            />
          )
        })}
      </span>
    </p>
  )
}

/**
 * The reel starts as a small framed window beside the copy and opens to the
 * full viewport as the visitor scrolls, the way a showreel takes the stage.
 */
function ExpandingReel() {
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const mobile = useMotionValue(0)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)

  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "end end"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const progress = reduce ? scrollYProgress : smooth

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)")
    const sync = () => mobile.set(media.matches ? 1 : 0)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [mobile])

  useEffect(() => {
    const element = track.current
    if (!element) {
      return
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView || reduce) {
      return
    }
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % intro.frames.length), 2600)
    return () => window.clearInterval(timer)
  }, [playing, inView, reduce])

  const openness = useTransform(progress, (value) => {
    const t = Math.min(1, Math.max(0, (value - 0.42) / 0.55))
    return 1 - Math.pow(1 - t, 3)
  })
  const clipPath = useTransform([openness, mobile], ([eased, small]: number[]) => {
    const from = small ? [34, 5, 26, 5] : [28, 5, 16, 56]
    const [top, right, bottom, left] = from.map((value) => value * (1 - eased))
    return `inset(${top}% ${right}% ${bottom}% ${left}% round ${28 * (1 - eased)}px)`
  })
  const imageScale = useTransform(openness, [0, 1], [reduce ? 1 : 1.22, 1])
  const captionOpacity = useTransform(openness, [0.6, 1], [0, 1])

  // The label chip follows the pointer inside the frame.
  const chip = useRef<HTMLButtonElement>(null)
  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (!chip.current || event.pointerType !== "mouse") {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    chip.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
  }
  function onLeave() {
    if (chip.current) {
      chip.current.style.transform = "translate(-50%, -50%)"
    }
  }

  const frame = intro.frames[index]

  return (
    <div ref={track} className="relative h-[190svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-ink will-change-[clip-path]"
          style={{ clipPath }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={frame.src}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0.2 : 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
                <Image src={frame.src} alt={frame.alt} fill sizes="100vw" className="object-cover object-top" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />

          <button
            ref={chip}
            type="button"
            onClick={() => setPlaying((current) => !current)}
            aria-pressed={!playing}
            className="absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-paper/90 py-2 pr-5 pl-2 text-sm font-medium text-ink shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-md transition-[transform,background-color] duration-[900ms] ease-out-expo hover:bg-paper"
          >
            <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
              {playing ? (
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                  <rect width="3" height="12" fill="currentColor" />
                  <rect x="7" width="3" height="12" fill="currentColor" />
                </svg>
              ) : (
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                  <path d="M0 0 L10 6 L0 12 Z" fill="currentColor" />
                </svg>
              )}
            </span>
            {playing ? `Pause ${intro.reelLabel.toLowerCase()}` : `Play ${intro.reelLabel.toLowerCase()}`}
          </button>

          <motion.div
            className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-6 text-paper md:inset-x-10 md:bottom-10"
            style={{ opacity: captionOpacity }}
          >
            <p className="max-w-xs text-sm text-paper/80" aria-live="polite">
              {frame.alt}
            </p>
            <div className="flex items-center gap-3 text-xs tracking-[0.18em] tabular-nums">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className="relative h-px w-16 bg-paper/25">
                <span
                  className="absolute inset-y-0 left-0 bg-paper transition-[width] duration-700 ease-out-expo"
                  style={{ width: `${((index + 1) / intro.frames.length) * 100}%` }}
                />
              </span>
              <span className="text-paper/50">{String(intro.frames.length).padStart(2, "0")}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <section id={intro.id} data-header="light" aria-labelledby="intro-title" className="relative bg-paper">
      <Container className="pt-28 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-3">
            <h2 id="intro-title" className="flex items-start gap-3 text-sm leading-6 font-medium">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                {intro.kicker[0]}
                <br />
                {intro.kicker[1]}
              </span>
            </h2>
          </Reveal>
          <div className="text-[clamp(1.6rem,3.3vw,3.15rem)] leading-[1.12] font-normal tracking-[-0.03em] md:col-span-9">
            <ScrollStatement text={intro.statement} />
            <Reveal className="mt-10" y={24}>
              <TextLink href={intro.link.href}>{intro.link.label}</TextLink>
            </Reveal>
          </div>
        </div>
      </Container>
      <ExpandingReel />
    </section>
  )
}
