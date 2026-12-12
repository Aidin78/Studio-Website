import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { BackToTop } from "@/components/back-to-top"
import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ButtonLink } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { RollText } from "@/components/ui/roll-text"
import { SmoothImage } from "@/components/ui/smooth-image"
import { getService, services } from "@/content/services"
import { archive, archiveSlug, getWorkSlug, site } from "@/content/site"
import { pageMetadata, studioSocialImage } from "../../seo"

type ServicePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return { title: `Service not found | ${site.name}` }

  return pageMetadata({
    path: `/services/${slug}`,
    title: `${service.metaTitle} | ${site.name}`,
    description: service.metaDescription,
    image: studioSocialImage,
  })
}

export default function ServicePage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-paper" />}>
      <ServiceContent params={params} />
    </Suspense>
  )
}

function archiveProject(slug: string) {
  return archive.find((item) => getWorkSlug(item.title) === slug || archiveSlug(item.title) === slug)
}

function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

async function ServiceContent({ params }: ServicePageProps) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const related = service.relatedWork.flatMap((workSlug) => {
    const project = archiveProject(workSlug)
    return project ? [project] : []
  })
  const others = services.filter((item) => item.slug !== service.slug)
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: "Worldwide",
  }
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${site.url}/services/${service.slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbList) }} />
      <SiteHeader />
      <main id="top" className="min-h-screen bg-paper">
        <section data-header="light" aria-labelledby="service-title" className="pt-32 pb-20 md:pt-44 md:pb-28">
          <Container>
            <Reveal y={16}>
              <p className="flex items-center gap-3 text-sm font-medium">
                <span className="size-1.5 rounded-full bg-accent" />
                {service.eyebrow}
              </p>
            </Reveal>
            <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
              <LineReveal
                as="h1"
                id="service-title"
                text={service.headline}
                className="min-w-0 text-balance font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light tracking-[-0.05em] md:col-span-8"
              />
              <Reveal className="min-w-0 md:col-span-4" delay={0.15} y={24}>
                <p className="max-w-md text-lg leading-7 text-muted">{service.lede}</p>
                <div className="mt-8">
                  <ButtonLink href="/#start">Start a project</ButtonLink>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <section data-header="light" aria-labelledby="fit-title" className="border-t border-line">
          <Container className="grid gap-8 py-20 md:grid-cols-12 md:items-end md:py-28">
            <LineReveal
              id="fit-title"
              text={service.fit.title}
              className="min-w-0 max-w-[14ch] font-serif text-[clamp(2.3rem,4.4vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em] md:col-span-5"
            />
            <Reveal className="min-w-0 md:col-span-6 md:col-start-7" y={24}>
              <p className="max-w-xl text-base leading-7 text-muted">{service.fit.text}</p>
            </Reveal>
          </Container>
        </section>

        {service.includes.length > 0 ? (
          <section data-header="light" aria-labelledby="includes-title" className="border-t border-line">
            <Container className="py-20 md:py-28">
              <SectionIntro id="includes-title" eyebrow="Included" title="What's included" />
              <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
                {service.includes.map((item) => (
                  <li key={item.title} className="min-w-0 rounded-2xl border border-line p-6 md:p-8">
                    <h3 className="font-serif text-2xl leading-none font-light tracking-[-0.03em]">{item.title}</h3>
                    <p className="mt-4 text-[15px] leading-6 text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}

        {service.steps.length > 0 ? (
          <section data-header="light" aria-labelledby="steps-title" className="border-t border-line">
            <Container className="py-20 md:py-28">
              <SectionIntro id="steps-title" eyebrow="Steps" title="How the work runs" />
              <div className="relative mt-12 md:mt-16">
                <span aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-line" />
                <ol>
                  {service.steps.map((step, index) => (
                    <li key={step.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-5 pb-12 last:pb-0 md:gap-6">
                      <span className="relative z-10 grid size-10 place-items-center rounded-full border border-line bg-paper text-xs tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 pt-1.5">
                        <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.4rem)] leading-none font-light tracking-[-0.035em]">
                          {step.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-[15px] leading-6 text-muted">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Container>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section data-header="light" aria-labelledby="related-work-title" className="border-t border-line">
            <Container className="py-20 md:py-28">
              <SectionIntro id="related-work-title" eyebrow="Work" title="Related work" />
              <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
                {related.map((project, index) => {
                  const workSlug = getWorkSlug(project.title)
                  return (
                    <Reveal key={workSlug} delay={(index % 3) * 0.1} y={60}>
                      <Link
                        href={`/work/${workSlug}`}
                        data-cursor="View"
                        className="roll-trigger group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
                      >
                        <div className="relative aspect-[1.42] overflow-hidden rounded-[1.1rem] bg-paper-2 [clip-path:inset(0%_round_1.1rem)] transition-[clip-path] duration-[900ms] ease-out-expo group-hover:[clip-path:inset(3%_round_1.6rem)]">
                          <SmoothImage
                            src={project.thumb}
                            alt={`${project.title} project preview`}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                            className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.08]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-5 right-5 grid size-10 scale-75 place-items-center rounded-full bg-paper text-sm text-ink opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover:scale-100 group-hover:rotate-45 group-hover:opacity-100"
                          >
                            ↑
                          </span>
                        </div>
                        <div className="mt-4">
                          <h3 className="font-serif text-2xl tracking-[-0.03em] md:text-[1.7rem]">
                            <RollText text={project.title} />
                          </h3>
                          <p className="mt-1 text-sm text-muted">{project.businessType}</p>
                        </div>
                      </Link>
                    </Reveal>
                  )
                })}
              </div>
            </Container>
          </section>
        ) : null}

        {service.faqs.length > 0 ? (
          <section data-header="light" aria-labelledby="faqs-title" className="border-t border-line">
            <Container className="py-20 md:py-28">
              <SectionIntro id="faqs-title" eyebrow="FAQs" title="Questions" />
              <div className="mt-12 border-b border-line md:mt-16">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="disclosure group/d border-t border-line">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 text-left font-serif text-[clamp(1.35rem,2.4vw,2rem)] leading-tight tracking-[-0.03em] transition-colors hover:text-ink/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                      <span className="min-w-0">{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="disclosure__icon grid size-11 shrink-0 place-items-center rounded-full border border-line font-sans text-xl transition-[transform,background-color,color] duration-500 ease-out-expo group-hover/d:bg-ink group-hover/d:text-paper"
                      >
                        +
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-6 text-base leading-7 text-muted">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </Container>
          </section>
        ) : null}

        <section data-header="light" aria-labelledby="service-cta-title" className="border-t border-line">
          <Container className="py-20 md:py-28">
            <LineReveal
              id="service-cta-title"
              text={service.cta.title}
              className="max-w-[14ch] font-serif text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.92] font-light tracking-[-0.05em]"
            />
            <Reveal y={24}>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">{service.cta.text}</p>
              <div className="mt-8">
                <ButtonLink href="/#start">Start a project</ButtonLink>
              </div>
            </Reveal>
          </Container>
        </section>

        {others.length > 0 ? (
          <section data-header="light" aria-labelledby="other-services-title" className="border-t border-line">
            <Container className="py-16 md:py-24">
              <SectionIntro id="other-services-title" eyebrow="Services" title="Other services" />
              <ul className="mt-10 border-t border-line md:mt-14">
                {others.map((item) => (
                  <li key={item.slug} className="border-b border-line">
                    <Link
                      href={`/services/${item.slug}`}
                      className="group flex items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      <span className="min-w-0 font-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-tight font-light tracking-[-0.03em] transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                        {item.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform duration-700 ease-out-expo group-hover:-rotate-45"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}

function SectionIntro({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div>
      <Reveal y={16}>
        <p className="flex items-center gap-3 text-sm font-medium">
          <span className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
      </Reveal>
      <LineReveal
        id={id}
        text={title}
        className="mt-5 max-w-[14ch] font-serif text-[clamp(2.3rem,4.4vw,4.2rem)] leading-[0.98] font-light tracking-[-0.045em]"
      />
    </div>
  )
}
