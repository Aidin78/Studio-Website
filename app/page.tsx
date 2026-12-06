import { BackToTop } from "@/components/back-to-top"
import { Closing } from "@/components/home/closing"
import { Hero } from "@/components/home/hero"
import { MoreWork } from "@/components/home/more-work"
import { PhoneGallery } from "@/components/home/phone-gallery"
import { Process } from "@/components/home/process"
import { ProjectReel } from "@/components/home/project-reel"
import { Services } from "@/components/home/services"
import { StudioRibbon } from "@/components/home/studio-ribbon"
import { Support } from "@/components/home/support"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <ProjectReel />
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
