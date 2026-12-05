import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"

export function Support() {
  return (
    <section
      id={site.support.id}
      aria-labelledby="support-title"
      className="scroll-mt-24 bg-ink text-paper"
    >
      <Container className="py-20 md:py-28">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.18em] text-[#b7cfc3] uppercase">
            {site.support.eyebrow}
          </p>
          <h2
            id="support-title"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl"
          >
            {site.support.title}
          </h2>
          <div className="mt-10 grid gap-8 text-lg leading-relaxed text-pretty text-[#e7e2d8] md:grid-cols-2">
            {site.support.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
