import { Container } from "@/components/container"
import { ProjectForm } from "@/components/home/project-form"
import { Reveal } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { site } from "@/content/site"

export function Closing() {
  return (
    <section id={site.closing.id} data-header="light" aria-labelledby="start-title" className="relative bg-paper">
      <Container className="grid gap-16 py-28 md:grid-cols-12 md:py-40">
        <div className="md:col-span-5">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-sm font-medium">
              <span className="size-1.5 rounded-full bg-accent" />
              {site.closing.eyebrow}
            </p>
          </Reveal>
          <LineReveal
            id="start-title"
            text={site.closing.title}
            className="mt-5 max-w-[12ch] font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.92] font-light tracking-[-0.05em]"
          />
          <Reveal delay={0.15} y={24}>
            <p className="mt-8 max-w-sm text-base leading-7 text-muted">{site.closing.text}</p>
            <TextLink href={`mailto:${site.email}`} className="mt-8 text-lg">
              {site.email}
            </TextLink>
          </Reveal>
        </div>
        <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
          <ProjectForm />
        </Reveal>
      </Container>
    </section>
  )
}
