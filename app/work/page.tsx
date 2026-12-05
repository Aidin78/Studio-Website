import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { BackToTop } from "@/components/back-to-top"
import { Container } from "@/components/container"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { archive, getWorkSlug, site } from "@/content/site"

export const metadata: Metadata = {
  title: `Selected work | ${site.name}`,
  description: "Websites and digital products designed and developed for real businesses.",
}

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="min-h-screen bg-paper">
        <section id="work" aria-labelledby="work-title" className="pt-32 pb-24 md:pt-44 md:pb-32">
          <Container>
            <Link href="/" className="draw-line text-sm font-medium text-muted focus-visible:outline-2 focus-visible:outline-offset-4">
              Back to the studio
            </Link>
            <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
              <h1 id="work-title" className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em] md:col-span-8">
                Work built around real businesses.
              </h1>
              <p className="max-w-md text-base leading-7 text-muted md:col-span-4">
                A selection of websites and digital products across different industries. Open a project to see its scope and available details.
              </p>
            </div>

            <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-24">
              {archive.map((project) => {
                const featured = site.featured.projects.find((item) => item.title === project.title)
                const slug = getWorkSlug(project.title)
                return (
                  <li key={project.title}>
                    <Link href={`/work/${slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-2">
                        <Image
                          src={featured?.image ?? project.thumb}
                          alt={featured?.imageAlt ?? `${project.title} project preview`}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                          className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <h2 className="font-serif text-2xl tracking-[-0.03em]">{project.title}</h2>
                          <p className="mt-1 text-sm leading-6 text-muted">{project.businessType}</p>
                        </div>
                        <span className="mt-1 text-sm text-muted">{featured ? "Featured project" : "Project"}</span>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Container>
        </section>
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
