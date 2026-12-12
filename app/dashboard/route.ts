// Another local app (PCC) sends a permanent `/` -> `/dashboard` redirect on
// localhost:3000. Browsers cache that 308, so opening this site on the same
// port lands here. Clear the origin's HTTP cache (which holds the stale
// redirect) and send the visitor home.
export function GET() {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 })
  }

  return new Response(null, {
    status: 307,
    headers: {
      Location: "/",
      "Clear-Site-Data": '"cache"',
      "Cache-Control": "no-store",
    },
  })
}
