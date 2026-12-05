import type { ReactNode } from "react"

const primary =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#1a1a1a] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0e8f62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a]"

const secondary =
  "inline-flex min-h-12 items-center text-lg font-medium text-[#0e8f62] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e8f62]"

type ActionLinkProps = {
  href: string
  children: ReactNode
}

export function PrimaryLink({ href, children }: ActionLinkProps) {
  return (
    <a href={href} className={primary}>
      {children}
    </a>
  )
}

export function SecondaryLink({ href, children }: ActionLinkProps) {
  return (
    <a href={href} className={secondary}>
      {children}
    </a>
  )
}
