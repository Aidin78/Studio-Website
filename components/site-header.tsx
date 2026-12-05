"use client"

import { useEffect, useState } from "react"
import { Container } from "@/components/container"
import { StudioLogo } from "@/components/studio-logo"
import { site } from "@/content/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const lightSection = document.getElementById("who")
      const boundary = lightSection
        ? lightSection.getBoundingClientRect().top + window.scrollY - 80
        : window.innerHeight
      setSolid(window.scrollY > boundary)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const onChange = () => {
      if (media.matches) {
        setOpen(false)
      }
    }

    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        solid || open ? "border-b border-black/10 bg-[#f7f4ed]/90 text-[#101c22] shadow-[0_8px_30px_rgba(16,28,34,0.06)] backdrop-blur-xl" : "bg-transparent text-white"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4 md:h-28">
        <a
          href="#top"
          aria-label={site.name}
          className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <StudioLogo
            tone={solid || open ? "ink" : "paper"}
            draw
            className="h-8 w-auto md:h-10"
          />
        </a>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className={`flex items-center gap-8 rounded-full border px-5 py-3 backdrop-blur-md ${solid || open ? "border-black/10" : "border-white/15"}`}>
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-[#1f9f78] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.cta.href}
            className="text-base font-medium text-[#0e8f62] underline-offset-4 hover:underline md:text-lg"
          >
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">{site.cta.label}</span>
          </a>
          <button
            type="button"
            className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm md:hidden ${
              solid || open ? "border-black/20" : "border-white/30"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>
      {open ? (
        <nav id="mobile-nav" aria-label="Sections" className="border-t border-black/10 bg-white text-[#1a1a1a] md:hidden">
          <Container className="py-3">
            <ul className="flex flex-col">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block py-3 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
