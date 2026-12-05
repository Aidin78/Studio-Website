"use client"

import { FormEvent, useState } from "react"

export function ProjectForm() {
  const [sent, setSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`New website project from ${data.get("name") || "a new client"}`)
    const body = encodeURIComponent(
      `Name: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}\nBusiness: ${data.get("business") || ""}\n\nProject details:\n${data.get("details") || ""}`,
    )
    window.location.href = `mailto:hello@astudio.dev?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="mt-10 grid gap-4 md:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium">
        Name
        <input required name="name" className="min-h-12 rounded-xl border border-black/15 px-4 outline-none focus:border-accent" />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Email
        <input required type="email" name="email" className="min-h-12 rounded-xl border border-black/15 px-4 outline-none focus:border-accent" />
      </label>
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        Business name
        <input name="business" className="min-h-12 rounded-xl border border-black/15 px-4 outline-none focus:border-accent" />
      </label>
      <label className="grid gap-2 text-sm font-medium md:col-span-2">
        Tell us about the project
        <textarea required name="details" rows={5} className="rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-accent" />
      </label>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <button type="submit" className="min-h-12 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-accent">
          Send project brief
        </button>
        {sent ? <p className="text-sm text-muted">Your email app should open with the brief ready to send.</p> : null}
      </div>
    </form>
  )
}
