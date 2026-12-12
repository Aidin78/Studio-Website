import type { MetadataRoute } from "next"
import { services } from "@/content/services"
import { archive, getWorkSlug, site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/work` },
    ...archive.map(({ title }) => ({ url: `${site.url}/work/${getWorkSlug(title)}` })),
    ...services.map((service) => ({ url: `${site.url}/services/${service.slug}` })),
  ]
}
