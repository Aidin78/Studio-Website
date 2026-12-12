import Link from "next/link"
import { BackToTop } from "@/components/back-to-top"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { LineReveal } from "@/components/ui/line-reveal"
import { ProjectCTA } from "@/components/work/project-cta"
import { WorkGrid } from "@/components/work/work-grid"
import { archive, getWorkSlug, site } from "@/content/site"
import { pageMetadata, studioSocialImage } from "../seo"

export const metadata = pageMetadata({
  path: "/work",
  title: `Website design portfolio | ${site.name}`,
  description: "Explore website design and development work for businesses, public organizations, and teams across a range of industries.",
  image: studioSocialImage,
})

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
                text="Website design and development portfolio."
                className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em] md:col-span-8"
              />
              <Reveal className="md:col-span-4" delay={0.15} y={24}>
                <p className="max-w-md text-base leading-7 text-muted">
                  Explore websites and digital products for studios, manufacturers, public organizations, and more. Open a project to see its scope and available details.
                </p>
              </Reveal>
            </div>

            <WorkGrid projects={projects} />
          </Container>
        </section>
        <ProjectCTA prompt="Have a website project in mind?" label="Discuss a website project" />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
