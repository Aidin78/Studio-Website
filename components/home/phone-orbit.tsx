"use client"

import { useMotionValueEvent, useScroll } from "motion/react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { StudioLogo } from "@/components/studio-logo"
import { ButtonLink } from "@/components/ui/button"
import { site } from "@/content/site"

const { phones } = site
const count = phones.projects.length

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => value * value * (3 - 2 * value)

/**
 * A pinned stage where phones orbit past as the visitor scrolls. The phone
 * in the centre is lit and its story sits beside it; neighbours tilt away,
 * dim, and shrink. On small screens only the active phone stays in view and
 * its copy moves under it.
 */
export function PhoneOrbit() {
  const track = useRef<HTMLElement>(null)
  const items = useRef<(HTMLDivElement | null)[]>([])
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] })

  const paint = (progress: number) => {
    const width = window.innerWidth
    const small = width <= 640
    // Each project dwells in the centre before the next one slides in.
    const raw = clamp((progress - 0.06) / 0.86) * (count - 1)
    const base = Math.min(Math.floor(raw), count - 2)
    const position = base + smooth(clamp((raw - base - 0.18) / 0.64))
    const spread = small ? width * 0.62 : Math.min(width * 0.17, 250)

    items.current.forEach((item, index) => {
      if (!item) {
        return
      }
      const offset = index - position
      const distance = Math.abs(offset)
      // Phones that have passed leave quickly so they never sit under the copy.
      const opacity = small
        ? clamp(1 - Math.max(distance - 0.6, 0) / 0.5)
        : offset < 0
          ? clamp(1 - Math.max(distance - 0.55, 0) / 0.6)
          : clamp(1 - Math.max(distance - 2.1, 0) / 1.1)
      const copy = smooth(clamp(1 - distance * 1.6))
      item.style.setProperty("--phone-x", `${(offset * spread).toFixed(2)}px`)
      item.style.setProperty("--phone-y", `${(distance * 26).toFixed(2)}px`)
      item.style.setProperty("--phone-scale", `${1 - Math.min(distance, 3) * 0.13}`)
      item.style.setProperty("--phone-rotate", `${(offset * 4).toFixed(2)}deg`)
      item.style.setProperty("--phone-opacity", `${opacity}`)
      item.style.setProperty("--phone-dim", `${(clamp(distance / 1.15) * 0.6).toFixed(3)}`)
      item.style.setProperty("--copy-opacity", `${copy}`)
      item.style.setProperty("--copy-y", `${(offset * -36).toFixed(2)}px`)
      item.style.zIndex = `${40 - Math.round(distance * 5)}`
    })

    stage.current?.style.setProperty("--progress", `${clamp((progress - 0.06) / 0.86)}`)
    const next = Math.round(position)
    if (next !== activeRef.current) {
      activeRef.current = next
      setActive(next)
    }
  }

  useMotionValueEvent(scrollYProgress, "change", paint)

  useEffect(() => {
    paint(scrollYProgress.get())
    const onResize = () => paint(scrollYProgress.get())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
    // paint only reads refs and the latest progress value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const accent = phones.projects[active]?.accent ?? "#40c3c5"

  return (
    <section
      ref={track}
      id={phones.id}
      data-header="dark"
      aria-labelledby="phones-title"
      className="relative bg-ink text-paper"
      style={{ height: `${count * 90 + 70}svh` }}
    >
      <div
        ref={stage}
        className="sticky top-0 h-svh min-h-[600px] overflow-hidden"
        style={{ "--active-accent": accent } as React.CSSProperties}
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--paper)_1px,transparent_1px),linear-gradient(90deg,var(--paper)_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_62%_48%,#000_0%,transparent_65%)]" />
        <div
          className="pointer-events-none absolute top-1/2 left-[64%] aspect-[2/1] w-[min(90vw,1200px)] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background] duration-700 max-sm:top-[34%] max-sm:left-1/2"
          style={{
            background: `radial-gradient(ellipse, color-mix(in srgb, ${accent} 22%, transparent) 0%, color-mix(in srgb, ${accent} 7%, transparent) 35%, transparent 70%)`,
          }}
        />

        <div className="absolute inset-x-5 top-24 z-50 flex items-start justify-between gap-6 text-[11px] tracking-[0.18em] text-paper/50 uppercase md:inset-x-10 md:top-28">
          <h2 id="phones-title" className="max-w-[22ch] leading-5">
            <span className="text-paper">{phones.label[0]}</span>
            <span className="mx-2 text-paper/30">/</span>
            {phones.label[1]}
            <span className="sr-only">. {phones.title}</span>
          </h2>
          <span className="hidden tabular-nums sm:block">
            {String(active + 1).padStart(2, "0")} — {String(count).padStart(2, "0")}
          </span>
        </div>

        {phones.projects.map((project, index) => {
          const isActive = index === active
          return (
            <div
              key={project.client}
              ref={(element) => {
                items.current[index] = element
              }}
              className="pointer-events-none absolute inset-0"
              style={
                {
                  "--phone-accent": project.accent,
                  "--phone-x": `${index * 220}px`,
                  "--phone-y": `${index * 26}px`,
                  "--phone-scale": 1 - Math.min(index, 3) * 0.13,
                  "--phone-rotate": `${index * 4}deg`,
                  "--phone-opacity": index < 3 ? 1 : 0,
                  "--phone-dim": index === 0 ? 0 : 0.6,
                  "--copy-opacity": index === 0 ? 1 : 0,
                  "--copy-y": "0px",
                  zIndex: 40 - index * 5,
                } as React.CSSProperties
              }
              aria-hidden={!isActive}
            >
              <div
                className={`absolute z-[60] w-[min(36vw,520px)] will-change-[transform,opacity] max-sm:inset-x-5 max-sm:bottom-[calc(clamp(96px,14svh,150px)+env(safe-area-inset-bottom))] max-sm:w-auto max-sm:text-center sm:top-[30%] sm:left-10 md:left-[max(2.5rem,calc((100vw-72rem)/2+2rem))] ${
                  isActive ? "pointer-events-auto" : ""
                }`}
                style={{
                  opacity: "var(--copy-opacity)",
                  transform: "translate3d(0, var(--copy-y), 0)",
                }}
              >
                <p className="mb-5 flex items-center gap-3 text-[11px] tracking-[0.16em] text-paper/50 uppercase max-sm:hidden">
                  <span className="tabular-nums" style={{ color: project.accent }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {project.client}
                </p>
                <h3 className="font-serif text-[clamp(2.5rem,5.4vw,5.6rem)] leading-[0.9] font-light tracking-[-0.05em] text-balance max-sm:text-[clamp(2.2rem,10.5vw,3rem)]">
                  {project.title}
                </h3>
                <p className="mt-6 max-w-sm text-[15px] leading-6 text-paper/60 max-sm:hidden">{project.text}</p>
                <div className="mt-8 grid gap-2 border-t border-line-dark pt-4 text-[11px] tracking-[0.14em] text-paper/45 uppercase max-sm:hidden">
                  <span className="text-paper">{project.businessType}</span>
                  <span>{project.tags}</span>
                </div>
                {project.image === null ? (
                  <ButtonLink href={site.cta.href} tone="paper" className="mt-8 max-sm:mt-5">
                    {site.cta.label}
                  </ButtonLink>
                ) : (
                  <p className="mt-3 text-xs tracking-[0.14em] text-paper/50 uppercase sm:hidden">{project.businessType}</p>
                )}
              </div>

              <div
                className="absolute top-[52%] left-[68%] z-30 w-[clamp(190px,21vw,310px)] origin-[50%_62%] will-change-[transform,opacity] max-lg:left-[70%] max-lg:w-[clamp(180px,27vw,270px)] max-sm:top-[clamp(200px,38svh,320px)] max-sm:left-1/2 max-sm:w-[clamp(132px,min(42vw,25svh),190px)]"
                style={{
                  opacity: "var(--phone-opacity)",
                  transform:
                    "translate3d(calc(-50% + var(--phone-x)), calc(-50% + var(--phone-y)), 0) rotate(var(--phone-rotate)) scale(var(--phone-scale))",
                }}
              >
                <div className="phone">
                  <span className="phone__button phone__button--a" />
                  <span className="phone__button phone__button--b" />
                  <span className="phone__button phone__button--c" />
                  <span className="phone__button phone__button--d" />
                  <div className="phone__screen">
                    <span className="phone__island" />
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.client} on a phone`}
                        fill
                        sizes="(max-width: 640px) 190px, 310px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(circle_at_50%_30%,rgba(64,195,197,0.35),transparent_60%),linear-gradient(180deg,#121519,#0b0d0f)] p-6 text-center">
                        <StudioLogo tone="paper" className="h-auto w-3/4" />
                        <span className="text-[10px] tracking-[0.2em] text-paper/60 uppercase">Your site here</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        <div className="absolute right-5 bottom-8 z-50 hidden items-center gap-3 text-[11px] text-paper/45 tabular-nums sm:flex md:right-10 md:bottom-10">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <span className="relative h-px w-28 overflow-hidden bg-line-dark">
            <span className="absolute inset-0 origin-left bg-paper" style={{ transform: "scaleX(var(--progress, 0))" }} />
          </span>
          <span>{String(count).padStart(2, "0")}</span>
          <span className="ml-3 flex gap-1.5">
            {phones.projects.map((project, index) => (
              <span
                key={project.client}
                className="h-1 rounded-full transition-[width,opacity] duration-500 ease-out-expo"
                style={{
                  width: index === active ? 16 : 4,
                  opacity: index === active ? 1 : 0.3,
                  background: index === active ? accent : "var(--paper)",
                }}
              />
            ))}
          </span>
        </div>
        <p className="absolute bottom-8 left-5 z-50 text-[11px] tracking-[0.18em] text-paper/40 uppercase max-sm:hidden md:bottom-10 md:left-10">
          {phones.hint}
        </p>
      </div>
    </section>
  )
}
