import type { Metadata } from "next"
import { Fraunces, Outfit } from "next/font/google"
import type { ReactNode } from "react"
import { Cursor } from "@/components/cursor"
import { Preloader } from "@/components/preloader"
import { Providers } from "@/components/providers"
import { SmoothScroll } from "@/components/smooth-scroll"
import { site } from "@/content/site"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: `${site.name} — Websites for growing businesses`,
  description: site.description,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="min-h-svh bg-paper font-sans text-ink">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
