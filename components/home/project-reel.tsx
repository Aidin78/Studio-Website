"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react"
import { type CSSProperties, useRef, useState } from "react"
import { site } from "@/content/site"

const projects = site.featured.projects
const last = projects.length - 1
const stages = ["#eed2c9", "#c3d6da", "#d9d2bc"]
const thread = "M-60 350 C160 510 205 110 450 175 S680 448 847 264 S1070 42 1290 148"

function ProjectSlide({ index }: { index: number }) {
  const project = projects[index]
  return (
    <article className="reel-slide">
      <Link href={`/work/${project.slug}`} className="reel-picture" style={{ backgroundColor: stages[index] }}>
        <span className="reel-print">
          <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 900px) 57vw, 85vw" className="object-cover object-top" />
        </span>
      </Link>
      <div className="reel-caption">
        <p className="text-sm text-accent">{project.businessType}</p>
        <h3 className="mt-3 font-serif text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-[-0.05em]">{project.title}</h3>
        <p className="mt-4 max-w-[32ch] leading-relaxed text-paper/75">{project.outcome}</p>
        <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} project`} className="mt-5 inline-block border-b border-paper/50 pb-1">View project ↗</Link>
      </div>
    </article>
  )
}

export function ProjectReel() {
  const section = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [mobileActive, setMobileActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 })
  const touchPosition = useMotionValue(0)
  const touchTrace = useTransform(touchPosition, [0, 1], [.12, 1])
  const desktopTrace = useTransform(progress, [0, 1], [.12, 1])
  // Hold each composition long enough to read before sliding the film strip.
  const x = useTransform(progress, [0, .17, .41, .59, .83, 1], ["0%", "0%", "-100%", "-100%", "-200%", "-200%"])
  useMotionValueEvent(progress, "change", value => setActive(value < .29 ? 0 : value < .71 ? 1 : last))

  function select(index: number) {
    const track = section.current
    const strip = rail.current
    if (!track || !strip) return
    if (getComputedStyle(strip).overflowX === "auto") {
      strip.scrollTo({ left: index * strip.clientWidth, behavior: "smooth" })
      return
    }
    const top = window.scrollY + track.getBoundingClientRect().top + (track.offsetHeight - window.innerHeight) * index / last
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: .8 })
    else window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <section ref={section} id={site.featured.id} data-header="dark" aria-labelledby="reel-title" className="project-reel bg-ink text-paper">
      <div className="reel-stage">
        <svg className="reel-thread" aria-hidden="true" viewBox="0 0 1240 540" preserveAspectRatio="none" fill="none">
          <path d={thread} stroke="currentColor" opacity=".18" />
          <motion.path className="desktop-trace" d={thread} stroke="currentColor" style={{ pathLength: desktopTrace }} />
          <motion.path className="touch-trace" d={thread} stroke="currentColor" style={{ pathLength: touchTrace }} />
        </svg>
        <div className="reel-inner">
          <header className="flex items-center justify-between gap-5">
            <h2 id="reel-title" className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-none tracking-[-0.045em]">Selected work</h2>
            <div className="reel-controls flex gap-1">
              {projects.map((project, index) => (
                <button key={project.slug} onClick={() => select(index)} aria-label={`Show ${project.title}`}
                  className="reel-selector size-11 rounded-full border border-paper/25 text-sm"
                  data-desktop-current={active === index} data-touch-current={mobileActive === index}>
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </header>
          <div className="reel-line my-5 h-px bg-paper/20" aria-hidden="true" style={{ "--touch-progress": (mobileActive + 1) / projects.length } as CSSProperties}>
            <motion.div className="h-full origin-left bg-accent" style={{ scaleX: progress }} />
          </div>
          <div className="reel-window" ref={rail} onScroll={event => {
            const node = event.currentTarget
            touchPosition.set(node.scrollLeft / Math.max(1, node.scrollWidth - node.clientWidth))
            setMobileActive(Math.round(node.scrollLeft / node.clientWidth))
          }}>
            <motion.div className="reel-strip" style={{ x }}>
              {projects.map((project, index) => (
                <div key={project.slug} className="reel-cell" data-desktop-current={active === index} data-touch-current={mobileActive === index} onFocus={() => {
                  // Bring an offscreen case into view when reached via the keyboard.
                  if (rail.current && getComputedStyle(rail.current).overflowX === "clip" && active !== index) select(index)
                }}>
                  <ProjectSlide index={index} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
