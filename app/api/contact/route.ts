import { site } from "@/content/site"

type ContactPayload = {
  name?: unknown
  email?: unknown
  business?: unknown
  website?: unknown
  details?: unknown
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
