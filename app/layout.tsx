import type { Metadata } from "next"
import type { ReactNode } from "react"
import { site } from "@/content/site"
import "./globals.css"

export const metadata: Metadata = {
  title: `${site.name} — Websites for growing businesses`,
  description: site.description,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-paper font-sans text-ink">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
