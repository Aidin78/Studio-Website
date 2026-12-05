import { PrimaryLink } from "@/components/action-link"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"
import { ProjectForm } from "@/components/home/project-form"

export function Closing() {
  return (
    <section
      id={site.closing.id}
      aria-labelledby="start-title"
      className="scroll-mt-24 bg-[#ff8faf]"
    >
      <Container className="py-20 md:py-32">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
            {site.closing.eyebrow}
          </p>
          <h2
            id="start-title"
            className="mt-4 max-w-3xl font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl"
          >
            {site.closing.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            {site.closing.text}
          </p>
          <div className="mt-10">
            <PrimaryLink href={site.cta.href}>{site.cta.label}</PrimaryLink>
          </div>
          <ProjectForm />
        </Reveal>
      </Container>
    </section>
  )
}
