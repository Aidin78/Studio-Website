"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { Container } from "@/components/container"
import { Reveal, ease } from "@/components/home/reveal"
import { ButtonLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const { showreel, phones } = site
const SCENE_SECONDS = 4.4

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1.1, delay, ease },
})

function BrowserFrame({ src, alt, address }: { src: string; alt: string; address: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1b1e22] shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="mx-auto rounded-full bg-white/5 px-6 py-0.5 text-[9px] tracking-wide text-white/40">{address}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 80vw" className="object-cover object-top" />
      </div>
    </div>
  )
}

function MiniPhone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__screen">
        <span className="phone__island" />
        <Image src={src} alt={alt} fill sizes="160px" className="object-cover object-top" />
      </div>
    </div>
  )
}

function DevicePair({ desktop, phone, title, caption }: { desktop: string; phone: string; title: string; caption: string }) {
  return (
    <div className="absolute inset-0 grid items-center gap-8 p-6 md:grid-cols-[1.5fr_1fr] md:p-14">
      <div className="relative mx-auto w-full max-w-3xl">
        <motion.div {...rise(0)}>
          <BrowserFrame src={desktop} alt={`${title} desktop homepage`} address={title.toLowerCase().replace(/\s+/g, "")} />
        </motion.div>
        <motion.div
          className="absolute -right-2 -bottom-8 w-[22%] md:-right-8"
          initial={{ opacity: 0, y: 60, rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 1.2, delay: 0.25, ease }}
        >
          <MiniPhone src={phone} alt={`${title} on a phone`} />
        </motion.div>
      </div>
      <motion.div className="max-md:hidden md:pl-10" {...rise(0.35)}>
        <p className="text-[11px] tracking-[0.18em] text-paper/45 uppercase">{caption}</p>
        <p className="mt-3 font-serif text-5xl leading-none font-light tracking-[-0.04em]">{title}</p>
      </motion.div>
    </div>
  )
}

const scenes: { name: string; render: () => ReactNode }[] = [
  {
    name: "Title",
    render: () => (
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
        <motion.p className="text-[11px] tracking-[0.22em] text-paper/50 uppercase" {...rise(0)}>
          {site.name} · Showreel
        </motion.p>
        <motion.p
          className="mt-6 font-serif text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.92] font-light tracking-[-0.05em]"
          {...rise(0.12)}
        >
          Real websites.
          <br />
          <span className="text-paper/45">Real businesses.</span>
        </motion.p>
      </div>
    ),
  },
  {
    name: "Krets",
    render: () => (
      <DevicePair desktop="/work/krets.jpg" phone="/work/krets-phone.jpg" title="Krets" caption="Tattoo studio · Stockholm" />
    ),
  },
  {
    name: "Hamurabi",
    render: () => (
      <DevicePair desktop="/work/hammurabi.jpg" phone="/work/hammurabi-phone.jpg" title="Hamurabi" caption="Legal studio · Iraq" />
    ),
  },
  {
    name: "Archive",
    render: () => (
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -inset-[30%] grid grid-cols-5 gap-3 md:grid-cols-7"
          initial={{ rotate: -10, scale: 1.25, opacity: 0 }}
          animate={{ rotate: -10, scale: 1, opacity: 1, y: ["0%", "-6%"] }}
          transition={{ duration: SCENE_SECONDS + 1, ease: "linear", opacity: { duration: 0.8 }, scale: { duration: 1.6, ease } }}
        >
          {[...showreel.archive, ...showreel.archive].map((project, index) => (
            <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-md bg-ink-2">
              <Image src={project.thumb} alt="" fill sizes="200px" className="object-cover" />
            </div>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <motion.p
            className="font-serif text-[clamp(4rem,13vw,11rem)] leading-none font-light tracking-[-0.06em] tabular-nums"
            {...rise(0.2)}
          >
            {showreel.archive.length}
          </motion.p>
          <motion.p className="mt-2 text-sm tracking-[0.18em] text-paper/70 uppercase" {...rise(0.35)}>
            websites · designed and built by us
          </motion.p>
        </div>
      </div>
    ),
  },
  {
    name: "Mobile",
    render: () => (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 p-6">
        <div className="flex items-end justify-center gap-4 md:gap-8">
          {phones.projects
            .filter((project) => project.image)
            .map((project, index) => (
              <motion.div
                key={project.client}
                className={`w-[22vw] max-w-[150px] ${index === 1 ? "md:-translate-y-6" : ""}`}
                initial={{ opacity: 0, y: 90, rotate: (index - 1) * 6 }}
                animate={{ opacity: 1, y: 0, rotate: (index - 1) * 3 }}
                transition={{ duration: 1.2, delay: index * 0.12, ease }}
              >
                <MiniPhone src={project.image as string} alt={`${project.client} on a phone`} />
              </motion.div>
            ))}
        </div>
        <motion.p className="font-serif text-[clamp(1.6rem,3.6vw,3rem)] leading-none font-light tracking-[-0.04em]" {...rise(0.45)}>
          Made for the phone in their pocket.
        </motion.p>
      </div>
    ),
  },
  {
    name: "Next",
    render: () => (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-[radial-gradient(circle_at_50%_60%,rgba(64,195,197,0.18),transparent_60%)] p-8 text-center">
        <motion.p className="font-serif text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.92] font-light tracking-[-0.05em]" {...rise(0)}>
          Your business
          <br />
          could be next.
        </motion.p>
        <motion.div {...rise(0.25)}>
          <ButtonLink href={site.cta.href} tone="paper">
            {site.cta.label}
          </ButtonLink>
        </motion.div>
      </div>
    ),
  },
]

export function Showreel() {
  const reduce = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const [scene, setScene] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = frameRef.current
    if (!element) {
      return
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const running = inView && !hovered && !stopped && !reduce
  const next = () => setScene((current) => (current + 1) % scenes.length)

  return (
    <section id={showreel.id} data-header="light" aria-labelledby="showreel-title" className="relative bg-paper">
      <Container className="pt-28 md:pt-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                {showreel.eyebrow}
              </p>
            </Reveal>
            <LineReveal
              id="showreel-title"
              text={showreel.title}
              className="mt-5 max-w-[16ch] font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.95] font-light tracking-[-0.045em]"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.15} y={24}>
            <p className="text-base leading-7 text-muted">{showreel.lede}</p>
          </Reveal>
        </div>
      </Container>

      <Container className="mt-14 md:mt-20">
        <Reveal y={60}>
          <div
            ref={frameRef}
            className="relative overflow-hidden rounded-[1.5rem] bg-ink text-paper shadow-[0_40px_100px_rgba(13,15,17,0.25)]"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            <div className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 text-[11px] tracking-[0.16em] text-paper/50 uppercase md:px-8 md:pt-7">
              <span>
                {site.name} · {showreel.eyebrow}
              </span>
              <span className="hidden sm:inline">{showreel.counter}</span>
            </div>
            <div className="relative z-10 mt-4 flex gap-1.5 px-5 md:px-8" role="tablist" aria-label="Showreel scenes">
              {scenes.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={index === scene}
                  aria-label={`Scene ${index + 1}: ${item.name}`}
                  onClick={() => setScene(index)}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-paper/15 transition-[height] duration-300 group-hover:h-1">
                    {index < scene ? <span className="absolute inset-0 bg-paper/70" /> : null}
                    {index === scene ? (
                      <span
                        key={`${scene}-${index}`}
                        className="absolute inset-0 origin-left bg-paper"
                        style={{
                          animation: reduce ? undefined : `reel-fill ${SCENE_SECONDS}s linear forwards`,
                          animationPlayState: running ? "running" : "paused",
                          transform: reduce ? "scaleX(1)" : undefined,
                        }}
                        onAnimationEnd={next}
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8.5]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={scene}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, filter: "blur(6px)", scale: 0.98 }}
                  transition={{ duration: reduce ? 0.2 : 0.7, ease }}
                >
                  {inView || scene !== 0 ? scenes[scene].render() : null}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute right-5 bottom-5 z-10 flex items-center gap-3 md:right-8 md:bottom-7">
              <span className="text-[11px] tracking-[0.16em] text-paper/50 tabular-nums">
                {String(scene + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setStopped((current) => !current)}
                aria-pressed={stopped}
                aria-label={stopped ? "Play showreel" : "Pause showreel"}
                className="grid size-10 place-items-center rounded-full border border-line-dark transition-colors hover:bg-paper hover:text-ink"
              >
                {stopped ? "▶" : "❚❚"}
              </button>
            </div>
          </div>
        </Reveal>
      </Container>

      <div className="mt-14 pb-28 md:mt-20 md:pb-36">
        <Container>
          <p className="mb-6 text-sm text-muted">All projects · hover to pause</p>
        </Container>
        <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track gap-6" style={{ "--duration": "90s" } as React.CSSProperties}>
            {[...showreel.archive, ...showreel.archive].map((project, index) => (
              <li
                key={index}
                aria-hidden={index >= showreel.archive.length}
                className="group w-[260px] shrink-0 md:w-[320px]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-2">
                  <Image
                    src={project.thumb}
                    alt={index < showreel.archive.length ? `${project.title} website` : ""}
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.07]"
                  />
                </div>
                <p className="mt-3 font-serif text-xl tracking-[-0.02em]">{project.title}</p>
                <p className="mt-1 truncate text-xs text-muted">{project.businessType}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
