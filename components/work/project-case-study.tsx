import { BackOffice } from "@/components/work/case-study/back-office"
import { CaseStudyDecisions } from "@/components/work/case-study/decisions"
import { ExpandingReel } from "@/components/work/case-study/expanding-reel"
import { CaseStudyHero } from "@/components/work/case-study/hero"
import { MobileScreens } from "@/components/work/case-study/mobile-screens"
import { NextProject } from "@/components/work/case-study/next-project"
import { CaseStudyOverview } from "@/components/work/case-study/overview"
import { PhotoMarquee } from "@/components/work/case-study/photo-marquee"
import { PinnedHomepage } from "@/components/work/case-study/pinned-homepage"
import { ResultTech } from "@/components/work/case-study/result-tech"
import { ScreensGallery } from "@/components/work/case-study/screens-gallery"
import { CaseStudyStats } from "@/components/work/case-study/stats"
import { VisualIdentity } from "@/components/work/case-study/visual-identity"
import type { WorkCaseStudy } from "@/content/work-case-studies"

type ProjectCaseStudyProps = {
  caseStudy: WorkCaseStudy
  slug: string
}

export function ProjectCaseStudy({ caseStudy, slug }: ProjectCaseStudyProps) {
  const urlLabel = caseStudy.live?.label ?? caseStudy.domain

  return (
    <article>
      <CaseStudyHero caseStudy={caseStudy} />
      <ExpandingReel reel={caseStudy.reel} urlLabel={urlLabel} title={caseStudy.title} />
      <CaseStudyOverview caseStudy={caseStudy} />
      <CaseStudyStats stats={caseStudy.stats} />
      <PhotoMarquee photos={caseStudy.photos} title={caseStudy.photosTitle} />
      <CaseStudyDecisions decisions={caseStudy.decisions} urlLabel={urlLabel} />
      <ScreensGallery screens={caseStudy.screens} />
      <PinnedHomepage
        fullHomepage={caseStudy.fullHomepage}
        homepageSections={caseStudy.homepageSections}
        urlLabel={urlLabel}
      />
      <MobileScreens screens={caseStudy.mobileScreens} />
      {caseStudy.backOffice ? <BackOffice backOffice={caseStudy.backOffice} urlLabel={urlLabel} /> : null}
      <VisualIdentity
        identity={caseStudy.identity}
        palette={caseStudy.palette}
        typography={caseStudy.typography}
      />
      <ResultTech outcome={caseStudy.outcome} implementation={caseStudy.implementation} />
      <NextProject currentSlug={slug} />
    </article>
  )
}
