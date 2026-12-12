import Link from "next/link"
import { Container } from "@/components/container"

type ProjectCTAProps = {
  prompt: string
  label?: string
}

export function ProjectCTA({ prompt, label = "Start a project" }: ProjectCTAProps) {
  return (
    <div className="border-t border-line bg-paper">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-10 md:py-12">
        <p className="max-w-lg text-base leading-7 text-muted">{prompt}</p>
        <Link
          href="/#start"
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {label}
        </Link>
      </Container>
    </div>
  )
}
