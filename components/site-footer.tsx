"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { usePathname } from "next/navigation"
import { useRef } from "react"
import { Container } from "@/components/container"
import { StudioLogo } from "@/components/studio-logo"
import { RollText } from "@/components/ui/roll-text"
import { site } from "@/content/site"

export function SiteFooter() {
  const pathname = usePathname()
  const onHome = pathname === "/"
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const y = useTransform(scrollYProgress, [0, 1], ["35%", "0%"])
  const opacity = useTransform(scrollYProgress, [0.2, 1], [0, 1])

  return (
    <footer ref={ref} data-header="dark" className="backdrop backdrop-ink overflow-hidden text-paper">
      <Container className="grid gap-12 pt-24 pb-10 md:grid-cols-12 md:pt-32">
        <div className="md:col-span-5">
          <p className="max-w-xs font-serif text-3xl leading-tight font-light tracking-[-0.03em]">
            Websites that a business can keep running.
          </p>
          <a href={`mailto:${site.email}`} className="draw-line mt-6 inline-block text-paper/70 hover:text-paper">
            {site.email}
          </a>
        </div>
        {onHome && (
          <div aria-hidden="true" className="relative md:col-span-3 md:col-start-6">
            {/* Where the homepage ribbon coils back into its loop. */}
            <div data-ribbon="end" className="ribbon-dock" />
          </div>
        )}
        <nav aria-label="Footer" className="md:col-span-4 md:col-start-9">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href.startsWith("#") ? (onHome ? item.href : `/${item.href}`) : item.href} className="roll-trigger text-lg text-paper/70 transition-colors hover:text-paper">
                  <RollText text={item.label} />
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="roll-trigger text-lg text-paper/70 transition-colors hover:text-paper">
                <RollText text="Back to top ↑" />
              </a>
            </li>
          </ul>
        </nav>
      </Container>
      <Container>
        <motion.div style={{ y, opacity }} className="pb-6 will-change-transform">
          <StudioLogo tone="paper" className="h-auto w-full" />
        </motion.div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line-dark py-6 text-sm text-paper/70">
          <span>
            © 2026 {site.name}
          </span>
          <span>Design, build, launch, support.</span>
        </div>
      </Container>
    </footer>
  )
}
