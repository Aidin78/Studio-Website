"use client"

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { type PointerEvent, useRef, useState } from "react"
import { LineReveal } from "@/components/ui/line-reveal"
import { SmoothImage } from "@/components/ui/smooth-image"
import { site } from "@/content/site"

const screens = [
  { project: site.featured.projects[0], caption: "Booking a tattoo", detail: "Choose an artist and request a session in Stockholm." },
  { project: site.featured.projects[1], caption: "Exploring the product range", detail: "Discover the manufacturer and its road equipment." },
  { project: site.featured.projects[2], caption: "Finding legal guidance", detail: "Explore legal services for companies entering Iraq." },
]
const last = screens.length - 1

export function PhoneGallery() {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  // Pinned scroll: the section is tall and the stage sticks while the phone works through its screens.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 })
  // Hold each screen long enough to read before it scrolls away inside the phone.
  const screenY = useTransform(progress, [0, .17, .41, .59, .83, 1], ["0%", "0%", "-100%", "-100%", "-200%", "-200%"])
  const dip = useTransform(progress, [.17, .29, .41, .59, .71, .83], [1, .95, 1, 1, .95, 1])
  useMotionValueEvent(progress, "change", value => setActive(value < .29 ? 0 : value < .71 ? 1 : last))

  // Entrance: the phone lifts into place as the section arrives.
  const { scrollYProgress: arrival } = useScroll({ target: section, offset: ["start end", "start start"] })
  const lift = useTransform(arrival, [0, 1], ["22%", "0%"])
  const grow = useTransform(arrival, [0, 1], [.82, 1])

  // The phone stands straight until a mouse moves over the section, then
  // leans towards the pointer; the glare slides with the lean.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const lean = { stiffness: 110, damping: 18, mass: .7 }
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-16, 16]), lean)
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [10, -10]), lean)
  const glare = useTransform(rotateY, [-16, 16], ["-40%", "60%"])

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse") return
    pointerX.set(Math.max(-1, Math.min(1, 2 * event.clientX / window.innerWidth - 1)))
    pointerY.set(Math.max(-1, Math.min(1, 2 * event.clientY / window.innerHeight - 1)))
  }
  function onPointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  function select(index: number) {
    if (reduce) {
      setActive(index)
      return
    }
    const track = section.current
    if (!track) return
    // Land inside each screen's hold, with room before the pin releases.
    const position = [.085, .5, .915][index]
    const top = window.scrollY + track.getBoundingClientRect().top + (track.offsetHeight - document.documentElement.clientHeight) * position
    if (window.__lenis) window.__lenis.scrollTo(top, { duration: .9 })
    else window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <section ref={section} aria-labelledby="phone-title" data-header="light" data-ribbon-stop="phone" data-scene={active} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className="phone-stage backdrop text-ink">
      <div className="phone-pin">
        <div className="phone-layout">
          <div className="phone-copy">
            <p className="mb-4 flex items-center gap-3 text-sm font-medium md:mb-5">
              <span className="size-1.5 rounded-full bg-accent" />
              Mobile first
            </p>
            <LineReveal id="phone-title" text="On the small screen." className="max-w-[12ch] font-serif text-[clamp(2.4rem,5.5vw,5.5rem)] leading-[0.95] font-light tracking-[-0.05em]" />
          </div>

          <div className="phone-holder" aria-hidden="true">
            <motion.div className="phone-device" style={reduce ? undefined : { y: lift, scale: grow, rotateX, rotateY }}>
              <span className="phone-key phone-key-action" />
              <span className="phone-key phone-key-up" />
              <span className="phone-key phone-key-down" />
              <span className="phone-key phone-key-power" />
              <motion.div className="phone-display" style={reduce ? undefined : { scale: dip }}>
                <motion.div className="phone-strip" style={{ y: reduce ? `${-active * 100}%` : screenY }}>
                  {screens.map(({ project }) => (
                    <div key={project.slug} className="phone-slide">
                      <SmoothImage src={project.mobileImage} alt="" fill sizes="(min-width: 900px) 20rem, 60vw" className="object-cover object-top" />
                    </div>
                  ))}
                </motion.div>
                <span className="phone-island" />
                <motion.span className="phone-glare" style={reduce ? undefined : { x: glare }} />
              </motion.div>
            </motion.div>
            <span className="phone-shadow" />
          </div>

          <div className="phone-details">
            <div className="min-h-20 border-l border-ink/25 pl-5 md:min-h-24" aria-live="polite">
              <div key={active} className="phone-description">
                <p className="text-sm text-ink/55">{screens[active].project.title}</p>
                <h3 className="mt-1 text-xl">{screens[active].caption}</h3>
                <p className="mt-1 max-w-[32ch] text-base text-ink/70">{screens[active].detail}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 md:mt-6">
              {[-1, 1].map(step => (
                <button key={step} type="button" aria-label={step < 0 ? "Previous phone screen" : "Next phone screen"}
                  disabled={!screens[active + step]} onClick={() => select(active + step)}
                  className="size-11 rounded-full border border-ink/30 text-lg transition-[background-color,color,transform] duration-500 ease-out-expo enabled:hover:scale-105 enabled:hover:bg-ink enabled:hover:text-paper disabled:opacity-30 md:size-12">
                  {step < 0 ? "←" : "→"}
                </button>
              ))}
              <span className="ml-4 flex gap-1.5">
                {screens.map((screen, index) => (
                  <button key={screen.project.slug} type="button" aria-label={`Show ${screen.project.title} on mobile`} onClick={() => select(index)}
                    className="grid h-6 place-items-center">
                    <span className={`block h-1 rounded-full transition-all duration-500 ease-out-expo ${active === index ? "w-8 bg-ink" : "w-2 bg-ink/25"}`} />
                  </button>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
