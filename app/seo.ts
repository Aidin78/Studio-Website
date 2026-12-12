import type { Metadata } from "next"
import { site } from "@/content/site"

export const studioTagline = "Custom websites your team can run"

type SocialImage = {
  url: string
  width: number
  height: number
  alt: string
  type?: string
}

export const studioSocialImage: SocialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${studioTagline}`,
  type: "image/png",
}

type PageMetadataOptions = {
  path: string
  title: string
  description: string
  image: SocialImage
  type?: "website" | "article"
}

export function pageMetadata({ path, title, description, image, type = "website" }: PageMetadataOptions): Metadata {
  const url = `${site.url}${path}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: site.name, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
