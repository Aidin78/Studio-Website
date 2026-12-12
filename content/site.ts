/**
 * Homepage copy and project data.
 * The display name, sample projects, and contact path are provisional.
 */

const landscapeImageSize = { width: 2560, height: 1600 } as const
const portraitImageSize = { width: 1080, height: 1350 } as const

export const archive = [
  { title: "Krets", businessType: "Tattoo studio, Stockholm", service: "Website development", thumb: "/work/thumbs/krets.webp", image: "/work/krets.webp", imageSize: landscapeImageSize },
  { title: "Clean Road", businessType: "Industrial manufacturer", service: "Website development and launch", thumb: "/work/thumbs/cleanroad.webp", image: "/work/cleanroad.webp", imageSize: landscapeImageSize },
  { title: "Hamurabi Iraq", businessType: "Legal studio", service: "Website development", thumb: "/work/thumbs/hammurabi.webp", image: "/work/hammurabi.webp", imageSize: landscapeImageSize },
  { title: "Bellboy", businessType: "Villa services", service: "Website and product development", thumb: "/work/thumbs/bellboy.webp", image: "/work/bellboy.webp", imageSize: landscapeImageSize },
  { title: "Daneshbonyan", businessType: "Government innovation programme", service: "Portal design and development", thumb: "/work/thumbs/daneshbonyan.webp", image: "/work/daneshbonyan.webp", imageSize: landscapeImageSize },
  { title: "Eitaa", businessType: "Messaging app", service: "Help centre and support desk", thumb: "/work/thumbs/eitaa.webp", image: "/work/eitaa.webp", imageSize: landscapeImageSize },
] as const

/** Projects without a case study yet. Hidden from the site (no page, link or sitemap entry) until each one is ready; move an entry into `archive` to publish it. */
export const archiveBacklog = [
  { title: "Sanjabak", businessType: "Publisher dashboard", service: "Product design and development", thumb: "/work/thumbs/sanjabak.webp", image: "/work/sanjabak.webp", imageSize: portraitImageSize },
  { title: "VOD", businessType: "Video platform", service: "Product design and development", thumb: "/work/thumbs/vod.webp", image: "/work/vod.webp", imageSize: portraitImageSize },
  { title: "Baqiyat", businessType: "Charity", service: "Website and member panel", thumb: "/work/thumbs/baqiyat.webp", image: "/work/baqiyat.webp", imageSize: portraitImageSize },
  { title: "SEP", businessType: "Payments", service: "Website development", thumb: "/work/thumbs/sep.webp", image: "/work/sep.webp", imageSize: portraitImageSize },
  { title: "Shahrekord", businessType: "Municipality", service: "Website development", thumb: "/work/thumbs/shahrekord.webp", image: "/work/shahrekord.webp", imageSize: portraitImageSize },
  { title: "GSI", businessType: "Geological survey", service: "Editorial redesign", thumb: "/work/thumbs/gsi.webp", image: "/work/gsi.webp", imageSize: portraitImageSize },
  { title: "Tootack", businessType: "Kindergarten", service: "Website development", thumb: "/work/thumbs/tootack.webp", image: "/work/tootack.webp", imageSize: portraitImageSize },
  { title: "Tahrirweb", businessType: "Document studio", service: "Product design and development", thumb: "/work/thumbs/tahrirweb.webp", image: "/work/tahrirweb.webp", imageSize: portraitImageSize },
  { title: "IDRO", businessType: "Industrial organization", service: "Website development", thumb: "/work/thumbs/idro.webp", image: "/work/idro.webp", imageSize: portraitImageSize },
  { title: "Parliament", businessType: "Parliament", service: "Portal development", thumb: "/work/thumbs/parliran.webp", image: "/work/parliran.webp", imageSize: portraitImageSize },
  { title: "ICOFC", businessType: "Oil company", service: "Website development", thumb: "/work/thumbs/icofc.webp", image: "/work/icofc.webp", imageSize: portraitImageSize },
  { title: "IPO", businessType: "Privatization", service: "Website development", thumb: "/work/thumbs/ipo.webp", image: "/work/ipo.webp", imageSize: portraitImageSize },
  { title: "Lavan", businessType: "Refinery", service: "Website development", thumb: "/work/thumbs/lavan.webp", image: "/work/lavan.webp", imageSize: portraitImageSize },
  { title: "Mehr", businessType: "University media", service: "Website development", thumb: "/work/thumbs/mediatums.webp", image: "/work/mediatums.webp", imageSize: portraitImageSize },
  { title: "Alumni", businessType: "Alumni office", service: "Website development", thumb: "/work/thumbs/alumni.webp", image: "/work/alumni.webp", imageSize: portraitImageSize },
  { title: "Pezeshki", businessType: "Medical school", service: "Website development", thumb: "/work/thumbs/pezeshki.webp", image: "/work/pezeshki.webp", imageSize: portraitImageSize },
  { title: "Lorestan Power", businessType: "Power distribution", service: "Website development", thumb: "/work/thumbs/ledc.webp", image: "/work/ledc.webp", imageSize: portraitImageSize },
  { title: "Yazd Power", businessType: "Power distribution", service: "Website development", thumb: "/work/thumbs/yed.webp", image: "/work/yed.webp", imageSize: portraitImageSize },
  { title: "Rasht Council", businessType: "City council", service: "Website development", thumb: "/work/thumbs/shorarasht.webp", image: "/work/shorarasht.webp", imageSize: portraitImageSize },
  { title: "Shahrekord News", businessType: "Newsroom", service: "Website development", thumb: "/work/thumbs/shahrekord-news.webp", image: "/work/shahrekord-news.webp", imageSize: portraitImageSize },
] as const

export function archiveSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export const site = {
  name: "Aidin Studio",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "http://localhost:3000",
  email: "hello@aidinstudio.com",
  description:
    "We design and build custom websites, launch them, train your team to run them, and provide support after launch.",
  cta: {
    label: "Start a project",
    href: "#start",
  },
  nav: [
    { label: "Studio", href: "#studio" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#start" },
  ],
  hero: {
    eyebrow: "Web design and development studio",
    title: "Custom websites your team can run.",
    lede: "We design and build your website, launch it, train your team to run it, and support you after launch.",
    secondaryCta: {
      label: "See the work",
      href: "#work",
    },
    scrollHint: "Scroll to explore",
  },
  intro: {
    id: "studio",
    kicker: ["Clear websites,", "built for your team."],
    statement:
      "We design and build websites for businesses and organizations, from local studios to manufacturers and public institutions. We plan each site around its audience and teach your team how to keep it current.",
    link: { label: "How we work", href: "#process" },
  },
  featured: {
    id: "work",
    eyebrow: "Featured work",
    title: "Websites for different kinds of work.",
    lede: "From a Stockholm tattoo studio to an industrial manufacturer and a legal firm, each project starts with its own needs.",
    more: { label: "Browse all projects", href: "/work" },
    projects: [
      {
        slug: "krets",
        title: "Krets",
        businessType: "Tattoo studio, Stockholm",
        tags: ["web", "design", "development", "booking"],
        outcome: "Artist portfolios, studio information, and a booking form bring the work and the next step together.",
        image: "/work/cards/krets.webp",
        mobileImage: "/work/krets-phone.webp",
        full: "/work/krets.webp",
        imageAlt: "Krets Tattoo homepage",
      },
      {
        slug: "cleanroad",
        title: "Clean Road",
        businessType: "Industrial manufacturer",
        tags: ["web", "development", "launch"],
        outcome: "A bilingual product catalog and partnership path connect visitors with the sales team.",
        image: "/work/cards/cleanroad.webp",
        mobileImage: "/work/cleanroad-phone.webp",
        full: "/work/cleanroad.webp",
        imageAlt: "Clean Road homepage",
      },
      {
        slug: "hammurabi",
        title: "Hamurabi Iraq",
        businessType: "Legal studio",
        tags: ["strategy", "web", "development"],
        outcome: "A five-language site explains services and market-entry steps for companies entering Iraq.",
        image: "/work/cards/hammurabi.webp",
        mobileImage: "/work/hammurabi-phone.webp",
        full: "/work/hammurabi.webp",
        imageAlt: "Hamurabi Iraq homepage",
      },
    ],
  },
  services: {
    id: "services",
    eyebrow: "Services",
    title: "From website design to support after launch.",
    note: "We plan the site with you, prepare your team to use it, and help after it goes live.",
  },
  process: {
    id: "process",
    eyebrow: "Process",
    title: "A clear path from planning to launch.",
    steps: [
      {
        number: "01",
        title: "Plan",
        text: "We learn about your organization and audience, then agree on the content and structure your site needs.",
      },
      {
        number: "02",
        title: "Design and build",
        text: "We design the pages, build the website, and prepare it for launch.",
      },
      {
        number: "03",
        title: "Launch and support",
        text: "We connect the domain, train your team to run the site, and help with fixes and improvements after launch.",
      },
    ],
  },
  support: {
    id: "support",
    eyebrow: "Training and support",
    title: "The website is ready when the team can run it.",
    marquee: ["Design", "Build", "Train", "Launch", "Support"],
    paragraphs: [
      "We show your team how to edit content, publish updates, and use the website before handoff.",
      "After launch, we can help with fixes, updates, and improvements as your needs change.",
    ],
  },
  closing: {
    id: "start",
    eyebrow: "A new project",
    title: "Let's start a conversation.",
    text: "Tell us about your organization, your website, and what you need next.",
  },
} as const

export function getWorkSlug(title: string) {
  return site.featured.projects.find((project) => project.title === title)?.slug ?? archiveSlug(title)
}

export function getWorkEntry(slug: string) {
  const featured = site.featured.projects.find((project) => project.slug === slug)
  if (featured) {
    const archiveProject = archive.find((item) => item.title === featured.title)
    return {
      slug: featured.slug,
      title: featured.title,
      businessType: featured.businessType,
      service: archiveProject?.service ?? featured.tags.join(" · "),
      image: featured.full,
      imageSize: landscapeImageSize,
      imageAlt: featured.imageAlt,
      outcome: featured.outcome,
      tags: featured.tags,
    }
  }

  const project = archive.find((item) => archiveSlug(item.title) === slug)
  if (!project) return null

  return {
    slug,
    title: project.title,
    businessType: project.businessType,
    service: project.service,
    image: project.image,
    imageSize: project.imageSize,
    imageAlt: `${project.title} project preview`,
    outcome: null,
    tags: [],
  }
}

export type Archive = typeof archive
