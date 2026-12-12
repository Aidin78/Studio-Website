"use client"

import { type FormEvent, useEffect, useRef, useState } from "react"
import { Magnetic } from "@/components/ui/magnetic"
import { RollText } from "@/components/ui/roll-text"
import { site } from "@/content/site"

function Field({
  name,
  label,
  type = "text",
  required = false,
  multiline = false,
  autoComplete,
  className = "",
}: {
  name: string
  label: string
  type?: string
  required?: boolean
  multiline?: boolean
  autoComplete?: string
  className?: string
}) {
  const shared =
    "peer w-full border-0 border-b border-line bg-transparent px-0 pt-7 pb-3 text-lg text-ink outline-none placeholder:text-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
  return (
    <label className={`group relative block ${className}`}>
      {multiline ? (
        <textarea name={name} required={required} rows={4} placeholder={label} className={`${shared} resize-y`} />
      ) : (
        <input name={name} type={type} required={required} autoComplete={autoComplete} placeholder={label} className={shared} />
      )}
      <span className="pointer-events-none absolute top-7 left-0 origin-left text-lg text-muted transition-[transform,color] duration-300 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-ink peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:scale-75">
        {label}
        {required ? " *" : ""}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 peer-focus:scale-x-100"
      />
    </label>
  )
}

type FormStatus = "idle" | "sending" | "sent" | "error"

export function ProjectForm() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [fallbackHref, setFallbackHref] = useState(`mailto:${site.email}`)
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") ?? "")
    const email = String(formData.get("email") ?? "")
    const subject = encodeURIComponent(`New website project from ${name || "a new client"}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness: ${formData.get("business") || ""}\nCurrent website: ${formData.get("website") || ""}\n\nProject details:\n${formData.get("details") || ""}`,
    )
    setFallbackHref(`mailto:${site.email}?subject=${subject}&body=${body}`)
    setStatus("sending")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(formData.entries()),
          started_at: startedAt.current,
        }),
      })
      if (!response.ok) throw new Error("Contact request failed")
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  const message = {
    idle: "Your details will be sent securely to the studio. Required fields are marked with an asterisk.",
    sending: "Sending your project brief…",
    sent: "Thanks. Your brief was sent. We’ll reply to the email address you provided.",
    error: "The form could not send your brief. You can send it directly by email instead.",
  }[status]

  return (
    <form onSubmit={submit} className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      <Field name="name" label="Your name" required autoComplete="name" />
      <Field name="email" label="Email" type="email" required autoComplete="email" />
      <Field name="business" label="Business name" autoComplete="organization" />
      <Field name="website" label="Current website" type="url" autoComplete="url" />
      <Field name="details" label="Tell us about the project" required multiline className="md:col-span-2" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company URL
          <input
            type="text"
            name="company_url"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-6 md:col-span-2">
        <Magnetic strength={0.15}>
          <button
            type="submit"
            disabled={status === "sending"}
            className="roll-trigger group relative inline-flex size-36 items-center justify-center overflow-hidden rounded-full bg-ink text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-60 md:size-40"
          >
            <span className="relative">
              <RollText text={status === "sending" ? "Sending…" : "Send project brief"} />
            </span>
          </button>
        </Magnetic>
        <div className="max-w-sm text-sm leading-6 text-muted" aria-live="polite" role="status">
          <p>{message}</p>
          {status === "error" ? (
            <a href={fallbackHref} className="draw-line mt-2 inline-block font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-4">
              Email the brief
            </a>
          ) : null}
        </div>
      </div>
    </form>
  )
}
