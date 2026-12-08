import { BackToTop } from "@/components/back-to-top"
import { Closing } from "@/components/home/closing"
import { Hero } from "@/components/home/hero"
import { MoreWork } from "@/components/home/more-work"
import { PhoneGallery } from "@/components/home/phone-gallery"
import { Process } from "@/components/home/process"
import { ProjectReel } from "@/components/home/project-reel"
import type { ProjectReels } from "@/components/home/studio-monitor"
import { Services } from "@/components/home/services"
import { StudioRibbon } from "@/components/home/studio-ribbon"
import { Support } from "@/components/home/support"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { site } from "@/content/site"
import { workCaseStudies } from "@/content/work-case-studies"

const reels: ProjectReels = Object.fromEntries(site.featured.projects.map(({ slug }) => {
  const study = workCaseStudies[slug]
  if (!study) throw new Error(`Missing case study for featured project: ${slug}`)
  const { mp4, webm, poster } = study.reel
  return [slug, { mp4, webm, poster, domain: study.domain }]
}))

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <ProjectReel reels={reels} />
        <MoreWork />
        <PhoneGallery />
        <Services />
        <Process />
        <Support />
        <Closing />
      </main>
      <SiteFooter />
      <BackToTop />
      <StudioRibbon />
    </>
  )
}
