import { Container } from "@/components/container"
import { SmokeField } from "@/components/home/smoke-field"
import { ButtonLink, TextLink } from "@/components/ui/button"
import { site } from "@/content/site"

export function Hero() {
  const { hero } = site
  return (
    <section id={site.intro.id} data-header="dark" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-paper">
      <SmokeField />
      <div aria-hidden="true" className="studio-orbit">
        {Array.from({ length: 22 }, (_, index) => (
          <i key={index} style={{ transform: `rotate(${index * 5}deg) rotateY(${index * 3}deg)` }} />
        ))}
      </div>
      <Container className="relative flex min-h-[92svh] flex-col justify-end pt-[max(14rem,28svh)] pb-12 md:pb-16">
        <p className="mb-6 flex items-center gap-3 text-sm text-paper/80">
          <span className="size-2 rounded-full bg-accent" />{hero.eyebrow}
        </p>
        <h1 id="hero-title" className="max-w-[13ch] text-balance font-serif text-[clamp(3.2rem,7.3vw,7.3rem)] leading-[0.94] font-light tracking-[-0.055em]">
          {hero.title}
        </h1>
        <div className="mt-9 flex flex-wrap items-end justify-between gap-6 border-t border-paper/25 pt-6">
          <p className="max-w-[38ch] text-base leading-relaxed text-paper/80 md:text-lg">{hero.lede}</p>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink href={site.cta.href} tone="paper">{site.cta.label}</ButtonLink>
            <TextLink href={hero.secondaryCta.href}>{hero.secondaryCta.label}</TextLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
