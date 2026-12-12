"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"
import { SmoothImage } from "@/components/ui/smooth-image"

export type LightboxImage = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

type ImageLightboxProps = {
  images: readonly LightboxImage[]
  /** `null` leaves the lightbox closed. */
  index: number | null
  onClose: () => void
  onIndexChange: (index: number) => void
  /**
   * `frame` fits a screenshot in the viewport.
   * `page` keeps a full-length capture at a readable width and scrolls it.
   */
  variant?: "frame" | "page"
}

export function useImageLightbox() {
  const [index, setIndex] = useState<number | null>(null)
  const open = useCallback((next: number) => setIndex(next), [])
  const close = useCallback(() => setIndex(null), [])
  return { index, open, close }
}

export function ImageLightbox({
  images,
  index,
  onClose,
  onIndexChange,
  variant = "frame",
}: ImageLightboxProps) {
  // True only in the browser, so the portal never renders during server rendering.
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false)
  const image = index !== null ? images[index] : undefined


  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {image && index !== null ? (
        <LightboxDialog
          key="case-study-lightbox"
          image={image}
          index={index}
          count={images.length}
          onClose={onClose}
          onIndexChange={onIndexChange}
          variant={variant}
        />
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}

function LightboxDialog({
  image,
  index,
  count,
  onClose,
  onIndexChange,
  variant,
}: {
  image: LightboxImage
  index: number
  count: number
  onClose: () => void
  onIndexChange: (index: number) => void
  variant: "frame" | "page"
}) {
  const reduce = useReducedMotion()
  const captionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)

  const step = useCallback(
    (delta: number) => {
      if (count < 2) return
      onIndexChange((index + delta + count) % count)
    },
    [count, index, onIndexChange],
  )

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = "hidden"
    window.__lenis?.stop()

    const dialog = dialogRef.current
    const madeInert: Element[] = []
    if (dialog) {
      for (const child of document.body.children) {
        if (child === dialog || child.hasAttribute("inert")) continue
        child.setAttribute("inert", "")
        madeInert.push(child)
      }
    }

    const frame = requestAnimationFrame(() => dialogRef.current?.focus())

    return () => {
      cancelAnimationFrame(frame)
      for (const child of madeInert) child.removeAttribute("inert")
      root.style.overflow = previousOverflow
      window.__lenis?.start()
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }
      if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && count > 1) {
        event.preventDefault()
        step(event.key === "ArrowRight" ? 1 : -1)
        return
      }
      if (event.key !== "Tab") return
      const dialog = dialogRef.current
      if (!dialog) return
      const items = [dialog, ...dialog.querySelectorAll<HTMLElement>("button:not([disabled])")]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [count, onClose, step])

  const label = image.caption ?? image.alt

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={captionId}
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ink/92 text-paper backdrop-blur-md focus-visible:outline-none"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
    >
      <div
        className={`flex min-h-full flex-col ${
          variant === "page" ? "px-4 py-16 md:px-16 md:py-20" : "px-4 pt-16 pb-24 md:px-20 md:py-8"
        }`}
      >
        <figure
          className={variant === "page" ? "mx-auto w-full max-w-5xl" : "m-auto max-w-full"}
          style={
            variant === "page"
              ? undefined
              : { width: `min(100%, calc(78svh * ${image.width} / ${image.height}))` }
          }
          onClick={(event) => event.stopPropagation()}
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={(event) => {
            if (variant === "page" || count < 2 || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            swipe.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerUp={(event) => {
            if (!swipe.current) return
            const dx = event.clientX - swipe.current.x
            const dy = event.clientY - swipe.current.y
            swipe.current = null
            if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return
            step(dx < 0 ? 1 : -1)
          }}
        >
          <SmoothImage
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes={variant === "page" ? "(min-width: 1024px) 1024px, 94vw" : "92vw"}
            tone="ink"
            className="h-auto w-full"
          />
          <figcaption id={captionId} className="mt-4 text-center text-sm text-paper/75">
            {label}
            {image.caption && image.caption !== image.alt ? <span className="sr-only">. {image.alt}</span> : null}
          </figcaption>
          {count > 1 ? (
            <p className="mt-2 text-center font-mono text-xs tracking-[0.18em] text-paper/45">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
          ) : null}
        </figure>
      </div>

      <button
        type="button"
        data-cursor="Close"
        aria-label="Close"
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
        className="fixed top-4 right-4 z-10 grid size-11 place-items-center rounded-full border border-paper/30 text-paper transition-colors duration-500 hover:bg-paper hover:text-ink md:top-6 md:right-6"
      >
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
      </button>

      {count > 1 ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-10 flex justify-center gap-3 md:inset-x-5 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:justify-between">
          <LightboxStep label="Previous image" cursor="Prev" onStep={() => step(-1)}>
            ←
          </LightboxStep>
          <LightboxStep label="Next image" cursor="Next" onStep={() => step(1)}>
            →
          </LightboxStep>
        </div>
      ) : null}
    </motion.div>
  )
}

function LightboxStep({
  label,
  cursor,
  onStep,
  children,
}: {
  label: string
  cursor: string
  onStep: () => void
  children: string
}) {
  return (
    <button
      type="button"
      data-cursor={cursor}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onStep()
      }}
      className="pointer-events-auto grid size-11 place-items-center rounded-full border border-paper/30 bg-ink/40 text-lg text-paper transition-colors duration-500 hover:bg-paper hover:text-ink"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}

function subscribeNoop() {
  return () => {}
}
