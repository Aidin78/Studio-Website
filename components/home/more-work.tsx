import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { TextLink } from "@/components/ui/button"
import { archive, archiveSlug, site } from "@/content/site"

const featuredTitles = new Set<string>(site.featured.projects.map((project) => project.title))
const otherProjects = archive.filter((project) => !featuredTitles.has(project.title))
const projects = otherProjects.slice(0, 6)
const remaining = otherProjects.slice(6)

export function MoreWork() {
  return (
    <section data-header="light" aria-labelledby="more-work-title" className="relative bg-paper">
      <Container className="pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="flex flex-col gap-7 border-t border-line pt-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                More from the studio
              </p>
            </Reveal>
            <h2 id="more-work-title" className="mt-4 max-w-[12ch] font-serif text-[clamp(2.4rem,4.7vw,4.6rem)] leading-[0.96] font-light tracking-[-0.045em]">
              {site.featured.title}
            </h2>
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
              <Reveal key={project.title} delay={(index % 3) * 0.08} y={28}>
                <Link href={`/work/${slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink">
                  <div className="relative aspect-[1.42] overflow-hidden rounded-[1.1rem] bg-paper-2">
                    <Image
                      src={project.thumb}
                      alt={`${project.title} project preview`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-ink/75 text-sm text-paper backdrop-blur-md transition-transform duration-500 group-hover:rotate-45">↗</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl tracking-[-0.03em] md:text-[1.7rem]">{project.title}</h3>
                      <p className="mt-1 text-sm text-muted">{project.businessType}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
        <details className="mt-12 border-y border-line py-4">
          <summary className="cursor-pointer py-2 font-medium">More studio projects ({remaining.length})</summary>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {remaining.map(project => (
              <li key={project.title} className="border-t border-line">
                <Link href={`/work/${archiveSlug(project.title)}`} className="flex items-center justify-between gap-3 py-4 hover:underline">
                  {project.title}<span className="text-right text-sm text-muted">{project.businessType}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </section>
  )
}
