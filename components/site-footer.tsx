import { Container } from "@/components/container"
import { StudioLogo } from "@/components/studio-logo"
import { site } from "@/content/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10">
      <Container className="flex min-h-48 flex-col justify-center gap-8 py-12 md:min-h-72 md:flex-row md:items-center md:justify-between">
        <a
          href="#top"
          aria-label={site.name}
          className="block w-52 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:w-64"
        >
          <StudioLogo className="h-auto w-full" />
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-lg font-light transition-colors hover:text-[#0e8f62] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.cta.href}
                className="text-lg font-medium text-[#0e8f62] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {site.cta.label}
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  )
}
