import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"

export function Services() {
  return (
    <section
      id={site.services.id}
      aria-labelledby="services-title"
      className="scroll-mt-24 border-t border-line bg-white"
    >
      <Container className="py-20 md:py-28">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
            {site.services.eyebrow}
          </p>
          <h2
            id="services-title"
            className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl"
          >
            {site.services.title}
          </h2>
          <ol className="mt-12 border-b border-line">
            {site.services.items.map((item) => (
              <li
                key={item.number}
                className="group grid gap-3 border-t border-line py-8 transition-colors hover:bg-[#f7f4ed] md:grid-cols-12 md:gap-6 md:px-4"
              >
                <span className="text-sm text-accent md:col-span-2">
                  {item.number}
                </span>
                <h3 className="font-serif text-3xl leading-tight tracking-tight transition-colors group-hover:text-[#0e8f62] md:col-span-4">
                  {item.title}
                </h3>
                <p className="max-w-md text-pretty leading-relaxed text-muted md:col-span-6 md:pt-2">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl border-l-2 border-accent pl-4 text-sm leading-6 text-pretty">
            {site.services.note}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
