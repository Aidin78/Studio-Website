"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react"
import { site } from "@/content/site"

const ease = [0.22, 1, 0.36, 1] as const

export function PhoneStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const projects = site.work.projects.filter(
    (item): item is (typeof site.work.projects)[number] & { phone: string } =>
      "phone" in item,
  )
  const [active, setActive] = useState(0)
  const screenRefs = useRef<Array<HTMLImageElement | null>>([])
  const phoneRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  useEffect(() => {
    if (reduce) {
      return
    }

    const paint = (value: number) => {
      const last = projects.length - 1
      const scaled = Math.min(last, Math.max(0, value * last))
      const index = Math.min(last - 1, Math.floor(scaled))
      const local = scaled - index
      const mix = local < 0.62 ? 0 : (local - 0.62) / 0.38
      const atEnd = value >= 0.999

      screenRefs.current.forEach((image, imageIndex) => {
        if (!image) {
          return
        }
        let opacity = 0
        if (atEnd) {
          opacity = imageIndex === last ? 1 : 0
        } else if (imageIndex === index) {
          opacity = 1 - mix
        } else if (imageIndex === index + 1) {
          opacity = mix
        }
        image.style.opacity = String(opacity)
        const shift = imageIndex - (atEnd ? last : index + mix)
        image.style.transform = `translate3d(0, ${shift * 8}%, 0) scale(${1 + Math.max(0, 0.04 - Math.abs(shift) * 0.04)})`
      })

      if (phoneRef.current) {
        const sway = Math.sin(scaled * Math.PI) * 10
        const tilt = (local - 0.5) * 7
        phoneRef.current.style.transform = `translate3d(0, ${sway}px, 0) rotate(${tilt}deg)`
      }

      const shown = atEnd ? last : mix > 0.45 ? Math.min(last, index + 1) : index
      setActive((current) => (current === shown ? current : shown))
    }

    paint(scrollYProgress.get())
    const stop = scrollYProgress.on("change", paint)
    return () => stop()
  }, [projects.length, reduce, scrollYProgress])

  const project = projects[active]

  return (
    <section
      id={site.work.id}
      ref={sectionRef}
      aria-labelledby="phone-story-title"
      className="relative bg-[#071018] text-white"
      style={reduce ? undefined : { height: `${projects.length * 100}vh` }}
    >
      <div className={reduce ? "hidden" : "sticky top-0 flex h-svh items-center pt-24 pb-8"}>
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20 md:px-8">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-[#7ddec8] uppercase">
              Selected work
            </p>
            <div className="relative mt-6 min-h-64">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={reduce ? false : { opacity: 0, y: 42, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -28, filter: "blur(6px)" }}
                  transition={{ duration: reduce ? 0 : 0.45, ease }}
                >
                  <p className="font-serif text-5xl tracking-tight text-white/35">
                    0{active + 1}
                    <span className="text-white/20"> / 0{projects.length}</span>
                  </p>
                  <h2
                    id="phone-story-title"
                    className="mt-4 font-serif text-4xl tracking-tight md:text-6xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm tracking-[0.08em] text-white/55 uppercase">
                    {project.businessType}
                  </p>
                  <p className="mt-6 max-w-md text-lg leading-8 text-white/78">
                    {project.outcome}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div ref={phoneRef} className="relative mx-auto aspect-[9/19] h-[min(68svh,620px)] will-change-transform">
            <div className="relative h-full w-full rounded-[2.4rem] bg-[#0a0a0c] p-[7px] shadow-[0_40px_90px_rgba(0,0,0,0.45)]">
              <span className="absolute top-[18%] -left-[3px] h-8 w-[3px] rounded-l bg-[#2a2a2e]" />
              <span className="absolute top-[30%] -left-[3px] h-12 w-[3px] rounded-l bg-[#2a2a2e]" />
              <span className="absolute top-[26%] -right-[3px] h-16 w-[3px] rounded-r bg-[#2a2a2e]" />
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-black">
                <span className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                {projects.map((item, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={item.phone}
                    ref={(node) => {
                      screenRefs.current[index] = node
                    }}
                    src={item.phone}
                    alt={index === active ? `${item.title} on a phone` : ""}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    style={{ opacity: reduce ? (index === 0 ? 1 : 0) : index === 0 ? 1 : 0 }}
                    draggable={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {reduce ? (
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 md:grid-cols-3 md:px-8">
          {projects.map((item) => (
            <figure key={item.phone}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.phone}
                alt={`${item.title} on a phone`}
                className="mx-auto w-[180px] rounded-[1.6rem]"
              />
              <figcaption className="mt-4 text-center">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </section>
  )
}
