import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"

export function Audiences() {
  return (
    <section
      id={site.audiences.id}
      aria-labelledby="who-title"
      className="scroll-mt-24 border-t border-line"
    >
      <Container className="py-20 md:py-28">
        <Reveal>
          <h2
            id="who-title"
            className="max-w-xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl"
          >
            {site.audiences.title}
          </h2>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {site.audiences.items.map((item, index) => (
              <li key={item.title} className="border-t border-line pt-5">
                <span className="text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-tight tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-pretty text-muted">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  )
}
