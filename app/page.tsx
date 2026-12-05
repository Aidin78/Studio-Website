import { BackToTop } from "@/components/back-to-top"
import { Audiences } from "@/components/home/audiences"
import { Closing } from "@/components/home/closing"
import { FeaturedWork } from "@/components/home/featured-work"
import { Hero } from "@/components/home/hero"
import { Intro } from "@/components/home/intro"
import { PhoneOrbit } from "@/components/home/phone-orbit"
import { Process } from "@/components/home/process"
import { Services } from "@/components/home/services"
import { Showreel } from "@/components/home/showreel"
import { Support } from "@/components/home/support"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Intro />
        <FeaturedWork />
        <PhoneOrbit />
        <Showreel />
        <Services />
        <Audiences />
        <Process />
        <Support />
        <Closing />
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  )
}
