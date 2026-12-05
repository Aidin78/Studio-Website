import { StudioLogo } from "@/components/studio-logo"

/** sessionStorage key: set once the curtain has played in this visit. */
export const PRELOADER_KEY = "astudio:preloaded"

/**
 * Runs while the HTML is parsed, before the curtain is painted. On a repeat
 * page load in the same visit it marks <html> so the CSS hides the curtain;
 * on the first load it records that the curtain is about to play.
 */
const script = `try{var k=${JSON.stringify(PRELOADER_KEY)};if(sessionStorage.getItem(k)){document.documentElement.dataset.preloaded=""}else{sessionStorage.setItem(k,"1")}}catch(e){}`

/**
 * A short curtain that runs on CSS alone, so it lifts even before the page
 * hydrates. It plays once per visit (browser tab session) and is skipped
 * entirely when the visitor prefers reduced motion.
 */
export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="preloader" aria-hidden="true">
        <div className="preloader__logo">
          <StudioLogo tone="paper" draw className="h-auto w-full" />
        </div>
        <span className="preloader__bar" />
      </div>
    </>
  )
}

/** True in the browser when the curtain was skipped for this page load. */
export function preloaderSkipped() {
  return typeof document !== "undefined" && "preloaded" in document.documentElement.dataset
}
