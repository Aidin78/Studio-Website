import Link from "next/link"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { RollText } from "@/components/ui/roll-text"
import { SmoothImage } from "@/components/ui/smooth-image"
import { archive, archiveSlug, site } from "@/content/site"

const featuredTitles = new Set<string>(site.featured.projects.map((project) => project.title))
const otherProjects = archive.filter((project) => !featuredTitles.has(project.title))
const projects = otherProjects.slice(0, 6)
const remaining = otherProjects.slice(6)

export function MoreWork() {
  return (
    <section data-header="light" aria-labelledby="more-work-title" className="backdrop">
      <Container className="pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="flex flex-col gap-7 border-t border-line pt-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                More from the studio
              </p>
            </Reveal>
            <LineReveal
              id="more-work-title"
              text={site.featured.title}
              className="mt-4 max-w-[12ch] font-serif text-[clamp(2.4rem,4.7vw,4.6rem)] leading-[0.96] font-light tracking-[-0.045em]"
            />
          </div>
          <div className="max-w-sm md:pb-2">
            <p className="text-base leading-7 text-muted">A few more websites and products from the archive, each built around the needs of its team.</p>
            <TextLink href="/work" className="mt-5">{`Browse all ${archive.length} projects`}</TextLink>
          </div>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
          {projects.map((project, index) => {
            const slug = archiveSlug(project.title)
            return (
              <Reveal key={project.title} delay={(index % 3) * 0.1} y={60}>
                <Link href={`/work/${slug}`} data-cursor="View" className="roll-trigger group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink">
                  <div className="relative aspect-[1.42] overflow-hidden rounded-[1.1rem] bg-paper-2 [clip-path:inset(0%_round_1.1rem)] transition-[clip-path] duration-[900ms] ease-out-expo group-hover:[clip-path:inset(3%_round_1.6rem)]">
                    <SmoothImage
                      src={project.thumb}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.08]"
                    />
                    <span className="absolute top-5 right-5 grid size-10 scale-75 place-items-center rounded-full bg-paper text-sm text-ink opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover:scale-100 group-hover:rotate-45 group-hover:opacity-100">↑</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl tracking-[-0.03em] md:text-[1.7rem]"><RollText text={project.title} /></h3>
                      <p className="mt-1 text-sm text-muted">{project.businessType}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
        {remaining.length > 0 ? (
        <details className="disclosure group/d mt-16 border-y border-line">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] tracking-[-0.03em] transition-colors hover:text-ink/70">
            <span>More studio projects <span className="font-sans text-base text-muted tabular-nums">({remaining.length})</span></span>
            <span aria-hidden="true" className="disclosure__icon grid size-11 place-items-center rounded-full border border-line font-sans text-xl transition-[transform,background-color,color] duration-500 ease-out-expo group-hover/d:bg-ink group-hover/d:text-paper">+</span>
          </summary>
          <ul className="grid gap-x-10 pb-6 sm:grid-cols-2">
            {remaining.map(project => (
              <li key={project.title} className="border-t border-line">
                <Link href={`/work/${archiveSlug(project.title)}`} className="roll-trigger group flex items-center justify-between gap-3 py-4">
                  <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2"><RollText text={project.title} /></span>
                  <span className="text-right text-sm text-muted">{project.businessType}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
        ) : null}
      </Container>
    </section>
  )
}
