"use client"

import Image, { type ImageProps } from "next/image"
import { useState } from "react"

function imageSrc(src: ImageProps["src"]) {
  if (!src) return ""
  if (typeof src === "string") return src
  return "src" in src ? src.src : src.default.src
}

function frameClass(fill: ImageProps["fill"], className: string) {
  if (fill) return "image-frame absolute inset-0 block"
  if (/(?:^|\s)(?:h-full|size-full)(?:\s|$)/.test(className)) return "image-frame relative block h-full w-full"
  return "image-frame relative block"
}

type SmoothImageProps = ImageProps & {
  /** "ink" keeps the plate dark on full-bleed black sections. */
  tone?: "paper" | "ink"
}

/**
 * next/image with a visible shimmer until the file has decoded, then a short fade.
 * The plate sits on top of the photo, so callers can keep their own opacity and scale.
 */
export function SmoothImage({ className = "", alt, src, onLoad, onError, tone = "paper", ...props }: SmoothImageProps) {
  const srcKey = imageSrc(src)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const loaded = loadedSrc === srcKey

  return (
    <span data-loaded={loaded ? "true" : "false"} data-tone={tone} className={frameClass(props.fill, className)}>
      <span className="image-shimmer" aria-hidden="true">
        <span className="image-spinner" />
      </span>
      <Image
        {...props}
        src={src}
        alt={alt}
        onLoad={(event) => {
          setLoadedSrc(srcKey)
          onLoad?.(event)
        }}
        onError={(event) => {
          setLoadedSrc(srcKey)
          onError?.(event)
        }}
        className={className}
      />
    </span>
  )
}
