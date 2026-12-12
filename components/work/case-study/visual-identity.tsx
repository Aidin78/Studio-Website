"use client"

import { Manrope } from "next/font/google"
import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/home/reveal"
import type { WorkCaseStudy } from "@/content/work-case-studies"

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
})

type VisualIdentityProps = {
  identity: string
  palette: WorkCaseStudy["palette"]
  typography: WorkCaseStudy["typography"]
}

export function VisualIdentity({ identity, palette, typography }: VisualIdentityProps) {
  const [copied, setCopied] = useState<string | null>(null)
  const [status, setStatus] = useState("")
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copySwatch(swatch: WorkCaseStudy["palette"][number]) {
    const ok = await writeClipboard(swatch.hex)
    if (!ok) {
      setCopied(null)
      setStatus(`Could not copy ${swatch.name}, ${swatch.hex}`)
      return
    }
    setCopied(swatch.hex)
    const message = `Copied ${swatch.name}, ${swatch.hex}`
    setStatus((current) => (current === message ? `${message}\u00a0` : message))
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(null), 1600)
  }

  return (
    <section
      data-header="light"
      aria-labelledby="case-identity-title"
      className="bg-paper py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 md:px-10">
        <h2
          id="case-identity-title"
          className="font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.95] font-light tracking-[-0.045em]"
        >
          Visual identity
        </h2>
        <Reveal>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted md:text-lg">{identity}</p>
        </Reveal>

        <p className="sr-only" role="status">
          {status}
        </p>
        <ul className="case-study-palette mt-12 flex h-[min(52vw,22rem)] gap-2 md:mt-16 md:gap-3">
          {palette.map((swatch) => {
            const isCopied = copied === swatch.hex
            return (
              <li key={swatch.hex} className="case-study-swatch group relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-black/10 md:rounded-3xl">
                <button
                  type="button"
                  data-cursor="Copy"
                  className="absolute inset-0 flex h-full w-full flex-col justify-end p-4 text-left transition-[flex-grow] duration-500 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-[-6px] md:p-5"
                  style={{ backgroundColor: swatch.hex, color: isLight(swatch.hex) ? "#0d0f11" : "#f2f0eb" }}
                  aria-label={isCopied ? `Copied ${swatch.name} ${swatch.hex}` : `Copy ${swatch.name} ${swatch.hex}`}
                  onClick={() => void copySwatch(swatch)}
                >
                  <span className="case-study-swatch-label translate-y-2 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <span className="block text-sm font-medium">{swatch.name}</span>
                    <span className="mt-1 block font-mono text-xs tracking-wide opacity-80">
                      {isCopied ? "Copied" : swatch.hex}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-12">
          {typography.map((face) => {
            const isManrope = face.family.toLowerCase().includes("manrope")
            return (
              <li key={face.family} className="border-t border-line pt-8">
                <p
                  aria-hidden="true"
                  className={`text-[clamp(4rem,10vw,7rem)] leading-none tracking-[-0.05em] ${
                    isManrope ? manrope.className : "font-serif font-light"
                  }`}
                >
                  Aa
                </p>
                <h3 className={`mt-4 text-2xl ${isManrope ? manrope.className : "font-serif"}`}>
                  {face.family}
                </h3>
                <p className="mt-1 text-sm text-muted">{face.role}</p>
                <p className={`mt-5 text-lg leading-8 text-muted ${isManrope ? manrope.className : "font-serif"}`}>
                  {face.sample}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

async function writeClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    try {
      const area = document.createElement("textarea")
      area.value = value
      area.setAttribute("readonly", "")
      area.style.position = "fixed"
      area.style.left = "-9999px"
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand("copy")
      area.remove()
      return ok
    } catch {
      return false
    }
  }
}

function isLight(hex: string) {
  const value = hex.replace("#", "")
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}
