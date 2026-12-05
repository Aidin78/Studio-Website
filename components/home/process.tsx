import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"

export function Process() {
  return (
    <section
      id={site.process.id}
      aria-labelledby="process-title"
      className="scroll-mt-24 border-t border-line bg-[#f7f4ed]"
    >
      <Container className="py-20 md:py-28">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
            {site.process.eyebrow}
          </p>
          <h2
            id="process-title"
            className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl"
          >
            {site.process.title}
          </h2>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {site.process.steps.map((step) => (
              <li key={step.number} className="group rounded-2xl border border-line bg-white/60 p-5 transition-colors hover:bg-[#101c22] hover:text-white">
                <span className="text-sm text-accent transition-colors group-hover:text-[#ff6ea5]">
                  {step.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-tight tracking-tight transition-colors group-hover:text-[#0e8f62]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-pretty text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  )
}
