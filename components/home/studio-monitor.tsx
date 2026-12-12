"use client"

import Link from "next/link"
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react"
import { type PointerEvent, type ReactNode, type RefObject, useEffect, useRef, useState } from "react"
import { SmoothImage } from "@/components/ui/smooth-image"
import { site } from "@/content/site"

type ReelMedia = { mp4: string; webm?: string; poster: string; domain: string }
export type ProjectReels = Record<string, ReelMedia>

const projects = site.featured.projects
type Project = (typeof projects)[number]

const stageColors = ["#cfe2e2", "#d6d9e0", "#e2ddd3"]
const pinnedLayout = "(min-width: 900px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)"

function MonitorFrame({ project, domain, children }: { project: Project; domain: ReactNode; children: ReactNode }) {
  return (
    <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} project`} data-cursor="View" className="reel-monitor-frame">
      <div className="reel-monitor-screen">
        <div className="reel-monitor-bar" aria-hidden="true">
          <span className="reel-monitor-dots"><i /><i /><i /></span>
          <span className="reel-monitor-domain">{domain}</span>
        </div>
        <div className="reel-monitor-content">{children}</div>
      </div>
    </Link>
  )
}

export function CompactMonitor({ project, reel }: { project: Project; reel: ReelMedia }) {
  return (
    <div className="reel-monitor-compact">
      <MonitorFrame project={project} domain={reel.domain}>
        <SmoothImage src={reel.poster} alt="" fill sizes="(min-width: 768px) calc(100vw - 5rem), calc(100vw - 2.5rem)" className="object-cover object-top" />
      </MonitorFrame>
    </div>
  )
}

function useReelVisibility(section: RefObject<HTMLElement | null>) {
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = section.current
    if (!target || !window.IntersectionObserver) return

    const layout = window.matchMedia(pinnedLayout)
    let nearby: IntersectionObserver | undefined
    let inView: IntersectionObserver | undefined

    function observe() {
      nearby?.disconnect()
      inView?.disconnect()
      if (!layout.matches || !target) {
        setReady(false)
        setVisible(false)
        return
      }

      nearby = new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting || !layout.matches) return
        setReady(true)
        observer.disconnect()
      }, { rootMargin: `${window.innerHeight}px 0px` })
      // The hero fills the first viewport. Touching its bottom edge should not start playback.
      const visibleThreshold = 0.001
      inView = new IntersectionObserver(([entry]) => {
        setVisible(entry.intersectionRatio >= visibleThreshold && layout.matches)
      }, { threshold: visibleThreshold })
      nearby.observe(target)
      inView.observe(target)
    }

    observe()
    layout.addEventListener("change", observe)
    return () => {
      nearby?.disconnect()
      inView?.disconnect()
      layout.removeEventListener("change", observe)
    }
  }, [section])

  return { ready, visible }
}

function ReelVideo({ reel, play }: { reel: ReelMedia; play: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [hasFrame, setHasFrame] = useState(false)

  useEffect(() => {
    const element = video.current
    if (!element || !play) return

    element.play().catch(() => {
      // Muted autoplay can still be blocked. Leave the poster visible.
    })
    return () => element.pause()
  }, [play])

  return (
    <video ref={video} className="reel-monitor-video" data-has-frame={hasFrame} aria-hidden="true" muted loop playsInline preload="none"
      onPlaying={() => setHasFrame(true)} onError={() => setHasFrame(false)}>
      {reel.webm && <source src={reel.webm} type="video/webm" />}
      <source src={reel.mp4} type="video/mp4" />
    </video>
  )
}

function isPinned(section: HTMLElement | null) {
  if (!section) return false
  const { top, bottom } = section.getBoundingClientRect()
  return top <= 0 && bottom >= document.documentElement.clientHeight
}

export function StudioMonitor({ active, reels, section }: { active: number; reels: ProjectReels; section: RefObject<HTMLElement | null> }) {
  const { ready, visible } = useReelVisibility(section)
  const [change, setChange] = useState({ current: active, previous: -1 })
  if (active !== change.current) setChange({ current: active, previous: change.current })

  const { scrollY, scrollYProgress: arrival } = useScroll({ target: section, offset: ["start end", "start start"] })
  const entranceTilt = useTransform(arrival, [0, 1], [16, 0])
  const entranceScale = useTransform(arrival, [0, 1], [.9, 1])
  const rotateX = useSpring(0, { stiffness: 130, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 130, damping: 22 })

  function resetTilt() {
    rotateX.set(0)
    rotateY.set(0)
  }

  useMotionValueEvent(scrollY, "change", () => {
    if ((rotateX.get() || rotateY.get()) && !isPinned(section.current)) resetTilt()
  })

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || !isPinned(section.current)) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - left) / width * 2 - 1
    const y = (event.clientY - top) / height * 2 - 1
    rotateX.set(-4 * Math.max(-1, Math.min(1, y)))
    rotateY.set(4 * Math.max(-1, Math.min(1, x)))
  }

  return (
    <div className="reel-monitor" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div className="reel-monitor-ambient" aria-hidden="true">
        {projects.map(({ slug }, index) => (
          <span key={slug} data-current={index === active} style={{ backgroundColor: stageColors[index] }} />
        ))}
      </div>
      <motion.div className="reel-monitor-arrival" style={{ rotateX: entranceTilt, scale: entranceScale }}>
        <motion.div className="reel-monitor-desk" style={{ rotateX, rotateY }}>
          <div className="reel-monitor-shadow" aria-hidden="true" />
          <div className="reel-monitor-stand" aria-hidden="true" />
          <MonitorFrame project={projects[active]} domain={projects.map(({ slug }, index) => (
            <span key={slug} data-current={index === active}>{reels[slug].domain}</span>
          ))}>
            {projects.map(({ slug }, index) => (
              <div key={slug} className="reel-monitor-layer"
                data-position={index === active ? "current" : index === change.previous ? "outgoing" : "idle"}
                data-wipe={index === active && change.previous !== -1}>
                <SmoothImage src={reels[slug].poster} alt="" fill sizes="60vw" className="object-cover object-top" />
                {ready && <ReelVideo reel={reels[slug]} play={visible && index === active} />}
              </div>
            ))}
            {change.previous !== -1 && <span key={active} className="reel-monitor-glare" aria-hidden="true" />}
          </MonitorFrame>
          <div className="reel-monitor-phones" aria-hidden="true">
            {projects.map(({ slug, mobileImage }, index) => (
              <div key={slug} className="reel-monitor-phone" data-current={index === active}>
                <div><SmoothImage src={mobileImage} alt="" fill sizes="(min-width: 1344px) 140px, 11vw" className="object-cover object-top" /></div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
