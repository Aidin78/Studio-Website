"use client"

import { type FormEvent, useState } from "react"
import { Magnetic } from "@/components/ui/magnetic"
import { RollText } from "@/components/ui/roll-text"
import { site } from "@/content/site"

function Field({
  name,
  label,
  type = "text",
  required = false,
  multiline = false,
  className = "",
}: {
  name: string
  label: string
  type?: string
  required?: boolean
  multiline?: boolean
  className?: string
}) {
  const shared =
    "peer w-full border-0 border-b border-line bg-transparent px-0 pt-7 pb-3 text-lg text-ink outline-none placeholder:text-transparent"
  return (
    <label className={`group relative block ${className}`}>
      {multiline ? (
        <textarea name={name} required={required} rows={4} placeholder={label} className={`${shared} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} placeholder={label} className={shared} />
      )}
      <span className="pointer-events-none absolute top-7 left-0 origin-left text-lg text-muted transition-[transform,color] duration-500 ease-out-expo peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-ink peer-[:not(:placeholder-shown)]:-translate-y-6 peer-[:not(:placeholder-shown)]:scale-75">
        {label}
        {required ? " *" : ""}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-700 ease-out-expo peer-focus:scale-x-100"
      />
    </label>
  )
}

export function ProjectForm() {
  const [sent, setSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`New website project from ${data.get("name") || "a new client"}`)
    const body = encodeURIComponent(
      `Name: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}\nBusiness: ${data.get("business") || ""}\nCurrent website: ${data.get("website") || ""}\n\nProject details:\n${data.get("details") || ""}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      <Field name="name" label="Your name" required />
      <Field name="email" label="Email" type="email" required />
      <Field name="business" label="Business name" />
      <Field name="website" label="Current website" type="url" />
      <Field name="details" label="Tell us about the project" required multiline className="md:col-span-2" />
      <div className="mt-6 flex flex-wrap items-center gap-6 md:col-span-2">
        <Magnetic strength={0.25}>
          <button
            type="submit"
            className="roll-trigger group relative inline-flex size-36 items-center justify-center overflow-hidden rounded-full bg-ink text-sm font-medium text-paper md:size-40"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-100"
            />
            <span className="relative transition-colors duration-500 group-hover:text-ink">
              <RollText text="Send brief" />
            </span>
          </button>
        </Magnetic>
        <p className="max-w-xs text-sm text-muted" aria-live="polite">
          {sent ? "Your email app should open with the brief ready to send." : "Sends from your own email app, nothing is stored here."}
        </p>
      </div>
    </form>
  )
}
