import { site } from "@/content/site"

type ContactPayload = {
  name?: unknown
  email?: unknown
  business?: unknown
  website?: unknown
  details?: unknown
  company_url?: unknown
  started_at?: unknown
}

// In-memory rate limit; single Node process on a normal host (not serverless).
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const rateLimitByIp = new Map<string, number[]>()

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  const real = request.headers.get("x-real-ip")?.trim()
  if (real) return real
  return "unknown"
}

function pruneRateLimitMap(now: number) {
  for (const [ip, timestamps] of rateLimitByIp.entries()) {
    const recent = timestamps.filter((t) => now - t < RATE_WINDOW_MS)
    if (recent.length === 0) rateLimitByIp.delete(ip)
    else rateLimitByIp.set(ip, recent)
  }
}

function rateLimited(ip: string) {
  const now = Date.now()
  pruneRateLimitMap(now)
  const recent = (rateLimitByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) {
    rateLimitByIp.set(ip, recent)
    return true
  }
  recent.push(now)
  rateLimitByIp.set(ip, recent)
  return false
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, maxLength) : ""
}

export async function POST(request: Request) {
  let payload: ContactPayload
  try {
    const body: unknown = await request.json()
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid request." }, { status: 400 })
    }
    payload = body as ContactPayload
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 })
  }

  const honeypot = typeof payload.company_url === "string" ? payload.company_url.trim() : ""
  if (honeypot) {
    return Response.json({ sent: true })
  }

  if (rateLimited(clientIp(request))) {
    return Response.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    )
  }

  const startedAt = payload.started_at
  if (typeof startedAt === "number" && Number.isFinite(startedAt) && Date.now() - startedAt < 3000) {
    return Response.json({ sent: true })
  }

  const name = clean(payload.name, 120)
  const email = clean(payload.email, 254)
  const business = clean(payload.business, 160)
  const website = clean(payload.website, 500)
  const details = clean(payload.details, 6000)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!name || !emailPattern.test(email) || !details) {
    return Response.json({ error: "Add your name, a valid email address, and project details." }, { status: 400 })
  }
  if (website) {
    try {
      const url = new URL(website)
      if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Invalid protocol")
    } catch {
      return Response.json({ error: "Enter a complete website address, including https://." }, { status: 400 })
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    return Response.json({ error: "Contact email is not configured." }, { status: 503 })
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${business || "Not provided"}`,
    `Current website: ${website || "Not provided"}`,
    "",
    "Project details:",
    details,
  ].join("\n")

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || site.email],
        reply_to: email,
        subject: `New website project from ${name.replace(/\s+/g, " ")}`,
        text,
      }),
    })

    if (!response.ok) {
      return Response.json({ error: "The email provider could not deliver your brief." }, { status: 502 })
    }
    return Response.json({ sent: true })
  } catch {
    return Response.json({ error: "The email provider is unavailable." }, { status: 502 })
  }
}
