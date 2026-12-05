"use client"

import Image, { type ImageProps } from "next/image"
import { useState } from "react"

/**
 * next/image that eases in once its bytes arrive: it fades up from a soft
 * blur and a slight zoom, so nothing pops onto the page.
 */
export function SmoothImage({ className = "", alt, onLoad, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <Image
      {...props}
      alt={alt}
      onLoad={(event) => {
        setLoaded(true)
        onLoad?.(event)
      }}
      className={`transition-[opacity,filter,scale] duration-[1200ms] ease-out-expo motion-reduce:transition-none ${
        loaded ? "scale-100 opacity-100 blur-0" : "scale-[1.04] opacity-0 blur-md"
      } ${className}`}
    />
  )
}
