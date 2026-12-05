import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BackToTop } from "@/components/back-to-top"
import { Container } from "@/components/container"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { archive, getWorkEntry, getWorkSlug, site } from "@/content/site"

type WorkPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return archive.map((project) => ({ slug: getWorkSlug(project.title) }))
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getWorkEntry(slug)
  if (!project) return { title: `Project not found | ${site.name}` }

  return {
    title: `${project.title} | Work | ${site.name}`,
    description: project.outcome ?? `${project.service} for ${project.businessType}.`,
  }
}

export default async function ProjectPage({ params }: WorkPageProps) {
  const { slug } = await params
  const project = getWorkEntry(slug)
  if (!project) notFound()

  const isFeatured = site.featured.projects.some((item) => item.slug === slug)

  return (
    <>
      <SiteHeader />
      <main id="top" className="bg-paper">
        <article className="pt-32 pb-24 md:pt-44 md:pb-32">
          <Container>
            <Link href="/work" className="draw-line text-sm font-medium text-muted focus-visible:outline-2 focus-visible:outline-offset-4">
              All projects
            </Link>
            <header className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="text-sm font-medium text-muted">{project.businessType}</p>
                <h1 className="mt-4 font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em]">
                  {project.title}
                </h1>
              </div>
              <p className="max-w-lg text-lg leading-7 text-muted md:col-span-4">
                {project.outcome ?? `${project.service} for ${project.businessType}.`}
              </p>
            </header>

            <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-2xl bg-ink-2 md:mt-16 md:aspect-[16/9]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                preload
                sizes="(min-width: 1280px) 1184px, 92vw"
                className="object-contain"
              />
            </div>

            <div className="mt-12 grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
              <h2 className="font-serif text-2xl tracking-[-0.03em] md:col-span-3">Project details</h2>
              <dl className="grid gap-6 sm:grid-cols-2 md:col-span-8 md:col-start-5">
                <div>
                  <dt className="text-sm text-muted">Business</dt>
                  <dd className="mt-2 text-base">{project.businessType}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Scope</dt>
                  <dd className="mt-2 text-base">{project.service}</dd>
                </div>
                {project.tags.length > 0 ? (
                  <div className="sm:col-span-2">
                    <dt className="text-sm text-muted">Project focus</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-line px-3 py-1.5 text-sm">{tag}</span>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
              <p className="max-w-lg text-base leading-7 text-muted">
                {isFeatured ? "Have a similar project in mind?" : "Looking for a website or product for your business?"}
              </p>
              <Link href="/#start" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                Start a project
              </Link>
            </div>
          </Container>
        </article>
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
