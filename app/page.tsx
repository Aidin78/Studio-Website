import { BackToTop } from "@/components/back-to-top"
import { Audiences } from "@/components/home/audiences"
import { Closing } from "@/components/home/closing"
import { Hero } from "@/components/home/hero"
import { PhoneStory } from "@/components/home/phone-story"
import { Process } from "@/components/home/process"
import { SelectedWork } from "@/components/home/selected-work"
import { Services } from "@/components/home/services"
import { Support } from "@/components/home/support"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <PhoneStory />
        <Audiences />
        <Services />
        <SelectedWork />
        <Process />
        <Support />
        <Closing />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
