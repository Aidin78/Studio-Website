import { ImageResponse } from "next/og"
import { site } from "@/content/site"
import { studioSocialImage, studioTagline } from "./seo"

export const alt = studioSocialImage.alt
export const size = { width: studioSocialImage.width, height: studioSocialImage.height }
export const contentType = "image/png"

export default function OpenGraphImage() {
  // Use the ink, paper, and accent colors from globals.css.
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 92,
          background: "#0d0f11",
          color: "#f2f0eb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 33, fontWeight: 700 }}>
          <span style={{ width: 13, height: 13, borderRadius: 13, background: "#40c3c5" }} />
          {site.name}
        </div>
        <div style={{ maxWidth: 880, marginTop: 34, fontSize: 88, lineHeight: 1.04, letterSpacing: -5 }}>
          {studioTagline}
        </div>
      </div>
    ),
    size,
  )
}
