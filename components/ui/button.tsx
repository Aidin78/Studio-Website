import type { ReactNode } from "react"
import { Magnetic } from "@/components/ui/magnetic"
import { RollText } from "@/components/ui/roll-text"

type ButtonLinkProps = {
  href: string
  children: string
  tone?: "ink" | "paper"
  icon?: ReactNode
  className?: string
}

const tones = {
  ink: "bg-ink text-paper focus-visible:outline-ink",
  paper: "bg-paper text-ink focus-visible:outline-paper",
}

const fills = {
  ink: "bg-accent",
  paper: "bg-accent",
}

/**
 * Pill link with a magnetic pull, a fill that rises from the bottom, a letter
 * roll, and an arrow that slides out and back in.
 */
export function ButtonLink({ href, children, tone = "ink", icon = "→", className = "" }: ButtonLinkProps) {
  return (
    <Magnetic className={className}>
      <a
        href={href}
        className={`roll-trigger group relative inline-flex min-h-13 items-center gap-3 tracking-normal overflow-hidden rounded-full py-2 pr-2 pl-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 ${tones[tone]}`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 translate-y-full rounded-[inherit] transition-transform duration-[650ms] ease-out-expo group-hover:translate-y-0 ${fills[tone]}`}
        />
        <span className="relative transition-colors duration-500 group-hover:text-ink">
          <RollText text={children} />
        </span>
        <span
          aria-hidden="true"
          className={`relative grid size-9 place-items-center overflow-hidden rounded-full transition-colors duration-500 ${
            tone === "ink" ? "bg-paper text-ink" : "bg-ink text-paper"
          }`}
        >
          <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-[180%]">{icon}</span>
          <span className="absolute -translate-x-[180%] transition-transform duration-500 ease-out-expo group-hover:translate-x-0">
            {icon}
          </span>
        </span>
      </a>
    </Magnetic>
  )
}

type TextLinkProps = {
  href: string
  children: string
  className?: string
}

export function TextLink({ href, children, className = "" }: TextLinkProps) {
  return (
    <a
      href={href}
      className={`roll-trigger group inline-flex items-center gap-2 text-base font-medium tracking-normal focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
    >
      <span className="draw-line pb-1">
        <RollText text={children} />
      </span>
      <span aria-hidden="true" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1">
        ↗
      </span>
    </a>
  )
}
