import type { Metadata } from "next"
import Link from "next/link"
import { BackToTop } from "@/components/back-to-top"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { LineReveal } from "@/components/ui/line-reveal"
import { WorkGrid } from "@/components/work/work-grid"
import { archive, getWorkSlug, site } from "@/content/site"

export const metadata: Metadata = {
  title: `Selected work | ${site.name}`,
  description: "Websites and digital products designed and developed for real businesses.",
}

const projects = archive.map((project) => {
  const featured = site.featured.projects.find((item) => item.title === project.title)

  return {
    slug: getWorkSlug(project.title),
    title: project.title,
    businessType: project.businessType,
    image: featured?.image ?? project.thumb,
    imageAlt: featured?.imageAlt ?? `${project.title} project preview`,
    featured: Boolean(featured),
  }
})

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="min-h-screen bg-paper">
        <section id="work" aria-labelledby="work-title" className="pt-32 pb-24 md:pt-44 md:pb-32">
          <Container>
            <Reveal y={16}>
              <Link href="/" className="draw-line text-sm font-medium text-muted focus-visible:outline-2 focus-visible:outline-offset-4">
                Back to the studio
              </Link>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
              <LineReveal
                as="h1"
                id="work-title"
                text="Work built around real businesses."
                className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em] md:col-span-8"
              />
              <Reveal className="md:col-span-4" delay={0.15} y={24}>
                <p className="max-w-md text-base leading-7 text-muted">
                  A selection of websites and digital products across different industries. Open a project to see its scope and available details.
                </p>
              </Reveal>
            </div>

            <WorkGrid projects={projects} />
          </Container>
        </section>
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
