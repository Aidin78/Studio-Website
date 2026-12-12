const concurrency = 3
const timeoutMs = 90_000
const imagePattern = /(?:(?:https?:)?\/\/[^/\s"'<>\\,]+)?\/_next\/image\?[^,\s"'<>\\]+/gi

function decodeAmpersands(text) {
  return text.replace(/&(?:amp|#0*38|#x0*26);/gi, "&")
}

async function fetchText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) })
  if (!response.ok) {
    await response.body?.cancel()
    throw new Error(`HTTP ${response.status}`)
  }
  return response.text()
}

async function warmImage(url) {
  const started = performance.now()
  let status = "ERROR"
  try {
    // Match the cache variant served to browsers that support WebP.
    const response = await fetch(url, {
      headers: { Accept: "image/webp" },
      signal: AbortSignal.timeout(timeoutMs),
    })
    status = response.status
    // Drain the response so the request finishes before taking another URL.
    await response.body?.pipeTo(new WritableStream())
    console.log(`${status} ${Math.round(performance.now() - started)} ms ${url}`)
    return response.ok
  } catch (error) {
    console.error(`${status} ${Math.round(performance.now() - started)} ms ${url} (${error.message})`)
    return false
  }
}

async function main() {
  const base = URL.parse(process.argv[2] ?? "")
  if (!base || !["http:", "https:"].includes(base.protocol)) {
    throw new Error("Usage: node scripts/warm-images.mjs <http(s)://base-url>")
  }

  const started = performance.now()
  const sitemapUrl = new URL("/sitemap.xml", base)
  const sitemap = await fetchText(sitemapUrl).catch((error) => {
    throw new Error(`${sitemapUrl} (${error.message})`)
  })
  const pages = new Set()
  for (const [, entry] of sitemap.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)) {
    const location = entry.match(/<loc\b[^>]*>([\s\S]*?)<\/loc>/i)?.[1]?.trim()
    if (!location) continue
    const page = new URL(decodeAmpersands(location), base)
    // The sitemap can advertise a canonical host while warming a deploy URL.
    pages.add(`${base.origin}${page.pathname}${page.search}`)
  }
  if (pages.size === 0) throw new Error(`No page URLs found in ${sitemapUrl}`)

  const images = new Set()
  let pageFailures = 0
  for (const page of pages) {
    try {
      const html = await fetchText(page)
      for (const [candidate] of html.matchAll(imagePattern)) {
        const image = URL.parse(decodeAmpersands(candidate), page)
        if (image?.origin === base.origin && image.search) {
          image.hash = ""
          images.add(image.href)
        }
      }
    } catch (error) {
      pageFailures++
      console.error(`Page failed: ${page} (${error.message})`)
    }
  }

  let warmed = 0
  const queue = images.values()
  await Promise.all(Array.from({ length: concurrency }, async () => {
    for (const url of queue) {
      if (await warmImage(url)) warmed++
    }
  }))

  const imageFailures = images.size - warmed
  const seconds = ((performance.now() - started) / 1000).toFixed(1)
  console.log(`Summary: ${pages.size - pageFailures}/${pages.size} pages fetched, ${warmed}/${images.size} image URLs warmed, ${imageFailures} image failures, ${seconds} s total.`)
  if (pageFailures || imageFailures) process.exitCode = 1
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
