"use client"

import { useEffect, useRef } from "react"

type AutoplayVideoProps = {
  mp4: string
  webm?: string
  poster: string
  width: number
  height: number
  className?: string
  "aria-label"?: string
}

export function AutoplayVideo({
  mp4,
  webm,
  poster,
  width,
  height,
  className = "",
  "aria-label": ariaLabel,
}: AutoplayVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      aria-label={ariaLabel}
      className={className}
      width={width}
      height={height}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      {webm ? <source src={webm} type="video/webm" /> : null}
      <source src={mp4} type="video/mp4" />
    </video>
  )
}
