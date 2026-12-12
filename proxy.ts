import { NextResponse, type NextRequest } from "next/server"
import { getService } from "@/content/services"
import { getWorkEntry } from "@/content/site"

// Unknown /work/<slug> and /services/<slug> URLs must answer with a real 404.
// Slugs never contain a dot, so files under these paths (images, reels) pass
// straight through.
export function proxy(request: NextRequest) {
  const section = request.nextUrl.pathname.split("/")[1]
  const segment = request.nextUrl.pathname.split("/")[2] ?? ""
  if (segment.includes(".")) return NextResponse.next()

  let slug: string
  try {
    slug = decodeURIComponent(segment)
  } catch {
    return NextResponse.next()
  }

  if (section === "work") {
    if (getWorkEntry(slug)) return NextResponse.next()
  } else if (section === "services") {
    if (getService(slug)) return NextResponse.next()
  } else {
    return NextResponse.next()
  }

  return NextResponse.rewrite(new URL("/404", request.url), { status: 404 })
}

export const config = {
  matcher: ["/work/:slug", "/services/:slug"],
}
