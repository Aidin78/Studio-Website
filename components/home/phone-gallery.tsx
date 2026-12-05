"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { Container } from "@/components/container"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

const screens = [
  { project: site.featured.projects[0], caption: "Booking a tattoo", detail: "Choose an artist and request a session in Stockholm." },
  { project: site.featured.projects[1], caption: "Exploring the product range", detail: "Discover the manufacturer and its road equipment." },
  { project: site.featured.projects[2], caption: "Finding legal guidance", detail: "Explore legal services for companies entering Iraq." },
]

export function PhoneGallery() {
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function move(index: number) {
    const node = rail.current
    if (!node) return
    const screen = node.children[index] as HTMLElement
    node.scrollTo({
      left: screen.offsetLeft - (node.clientWidth - screen.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    })
  }

  return (
    <section aria-labelledby="phone-title" data-header="light" data-scene={active} className="phone-stage overflow-hidden text-ink">
      <Container className="grid items-center gap-8 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
        <div>
          <p className="mb-5 flex items-center gap-3 text-sm font-medium">
            <span className="size-1.5 rounded-full bg-accent" />
            Mobile first
          </p>
          <LineReveal id="phone-title" text="On the small screen." className="max-w-[12ch] font-serif text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.95] font-light tracking-[-0.05em]" />
          <div className="mt-8 min-h-24 border-l border-ink/25 pl-5" aria-live="polite">
            <div key={active} className="phone-description">
              <h3 className="text-xl">{screens[active].caption}</h3>
              <p className="mt-1 max-w-[32ch] text-base text-ink/70">{screens[active].detail}</p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2">
            {[-1, 1].map(step => (
              <button key={step} type="button" aria-label={step < 0 ? "Previous phone screen" : "Next phone screen"}
                disabled={!screens[active + step]} onClick={() => move(active + step)}
                className="size-12 rounded-full border border-ink/30 text-lg transition-[background-color,color,transform] duration-500 ease-out-expo enabled:hover:scale-105 enabled:hover:bg-ink enabled:hover:text-paper disabled:opacity-30">
                {step < 0 ? "←" : "→"}
              </button>
            ))}
            <span aria-hidden="true" className="ml-4 flex gap-1.5">
              {screens.map((screen, index) => (
                <span key={screen.project.slug} className={`h-1 rounded-full transition-all duration-500 ease-out-expo ${active === index ? "w-8 bg-ink" : "w-2 bg-ink/25"}`} />
              ))}
            </span>
          </div>
        </div>
        <div ref={rail} className="phone-gallery" aria-label="Mobile website screens" tabIndex={0} onScroll={event => {
          const node = event.currentTarget
          const center = node.scrollLeft + node.clientWidth / 2
          const index = Array.from(node.children).findIndex(child => {
            const screen = child as HTMLElement
            return center <= screen.offsetLeft + screen.offsetWidth + 12
          })
          setActive(index < 0 ? screens.length - 1 : index)
        }}>
          {screens.map(({ project }, index) => (
            <figure key={project.slug} data-current={active === index} data-side={Math.sign(index - active)} className="phone-screen">
              <div className="relative aspect-[0.462] overflow-hidden rounded-[1.65rem] border-[5px] border-[#202728] bg-ink shadow-xl">
                <Image src={project.mobileImage} alt={`${project.title} mobile homepage`} fill sizes="(max-width: 600px) 57vw, 234px" className="object-cover object-top" />
              </div>
              <figcaption className="mt-5 text-center text-sm font-medium">{project.title}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
