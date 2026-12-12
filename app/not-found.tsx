import Link from "next/link"
import { Container } from "@/components/container"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ButtonLink } from "@/components/ui/button"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="min-h-[70svh] bg-paper pt-32 pb-24 md:pt-44 md:pb-32">
        <Container>
          <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em]">
            Page not found.
          </h1>
          <nav aria-label="Find your way back" className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href="/">Back to the studio</ButtonLink>
            <Link href="/work" className="draw-line text-sm font-medium text-muted">
              Browse the work
            </Link>
            <Link href="/#start" className="draw-line text-sm font-medium text-muted">
              Start a project
            </Link>
          </nav>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
