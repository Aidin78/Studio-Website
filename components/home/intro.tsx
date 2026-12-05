import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { site } from "@/content/site"

const { intro } = site

export function Intro() {
  return (
    <section
      id={intro.id}
      data-header="light"
      aria-labelledby="intro-title"
      className="relative bg-paper"
    >
      <Container className="py-24 md:py-32">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-3" y={16}>
            <h2 id="intro-title" className="flex items-start gap-3 text-sm leading-6 font-medium">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                {intro.kicker[0]}
                <br />
                {intro.kicker[1]}
              </span>
            </h2>
          </Reveal>
          <div className="md:col-span-9">
            <p className="text-[clamp(1.6rem,3.3vw,3.15rem)] leading-[1.12] font-normal tracking-[-0.03em]">
              {intro.statement}
            </p>
            <Reveal className="mt-8" y={20}>
              <TextLink href={intro.link.href}>{intro.link.label}</TextLink>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
