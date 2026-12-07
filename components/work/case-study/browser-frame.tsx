import type { ReactNode } from "react"

type BrowserFrameProps = {
  children: ReactNode
  url: string
  className?: string
  chromeClassName?: string
}

export function BrowserFrame({
  children,
  url,
  className = "",
  chromeClassName = "",
}: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden border border-white/10 bg-ink-2 shadow-2xl shadow-black/30 ${className}`}>
      <div
        aria-hidden="true"
        className={`flex items-center gap-2 border-b border-white/10 px-3 py-2.5 sm:px-4 sm:py-3 ${chromeClassName}`}
      >
        <span className="flex gap-1.5">
          <span className="size-1.5 rounded-full bg-white/35" />
          <span className="size-1.5 rounded-full bg-white/35" />
          <span className="size-1.5 rounded-full bg-white/35" />
        </span>
        <span className="ml-1 min-w-0 flex-1 truncate rounded-full bg-white/8 px-3 py-1 text-center text-[0.65rem] tracking-wide text-paper/45 sm:text-xs">
          {url}
        </span>
      </div>
      {children}
    </div>
  )
}
