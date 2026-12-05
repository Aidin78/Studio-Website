/**
 * Homepage copy and project data.
 * The display name, sample projects, and contact path are provisional.
 */

export const archive = [
  { title: "Krets", businessType: "Tattoo studio, Stockholm", service: "Website development", thumb: "/work/thumbs/krets.webp", image: "/work/krets.jpg" },
  { title: "Clean Road", businessType: "Industrial manufacturer", service: "Website development and launch", thumb: "/work/thumbs/cleanroad.webp", image: "/work/cleanroad.jpg" },
  { title: "Hamurabi Iraq", businessType: "Legal studio", service: "Website development", thumb: "/work/thumbs/hammurabi.webp", image: "/work/hammurabi.jpg" },
  { title: "VOD", businessType: "Video platform", service: "Product design and development", thumb: "/work/thumbs/vod.webp", image: "/work/vod.png" },
  { title: "Bellboy", businessType: "Villa services", service: "Website and product development", thumb: "/work/thumbs/bellboy.webp", image: "/work/bellboy.png" },
  { title: "Baqiyat", businessType: "Charity", service: "Website and member panel", thumb: "/work/thumbs/baqiyat.webp", image: "/work/baqiyat.png" },
  { title: "Sanjabak", businessType: "Publisher dashboard", service: "Product design and development", thumb: "/work/thumbs/sanjabak.webp", image: "/work/sanjabak.png" },
  { title: "Eitta", businessType: "Support desk", service: "Admin panel", thumb: "/work/thumbs/eitta.webp", image: "/work/eitta.png" },
  { title: "SEP", businessType: "Payments", service: "Website development", thumb: "/work/thumbs/sep.webp", image: "/work/sep.png" },
  { title: "Shahrekord", businessType: "Municipality", service: "Website development", thumb: "/work/thumbs/shahrekord.webp", image: "/work/shahrekord.png" },
  { title: "GSI", businessType: "Geological survey", service: "Editorial redesign", thumb: "/work/thumbs/gsi.webp", image: "/work/gsi.png" },
  { title: "Daneshbonyan", businessType: "Knowledge enterprises", service: "Portal development", thumb: "/work/thumbs/daneshbonyan.webp", image: "/work/daneshbonyan.png" },
  { title: "Tahrirweb", businessType: "Document studio", service: "Product design and development", thumb: "/work/thumbs/tahrirweb.webp", image: "/work/tahrirweb.png" },
  { title: "Tootack", businessType: "Kindergarten", service: "Website development", thumb: "/work/thumbs/tootack.webp", image: "/work/tootack.png" },
  { title: "IDRO", businessType: "Industrial organization", service: "Website development", thumb: "/work/thumbs/idro.webp", image: "/work/idro.png" },
  { title: "Mehr", businessType: "University media", service: "Website development", thumb: "/work/thumbs/mediatums.webp", image: "/work/mediatums.png" },
  { title: "Alumni", businessType: "Alumni office", service: "Website development", thumb: "/work/thumbs/alumni.webp", image: "/work/alumni.png" },
  { title: "Parliament", businessType: "Parliament", service: "Portal development", thumb: "/work/thumbs/parliran.webp", image: "/work/parliran.png" },
  { title: "ICOFC", businessType: "Oil company", service: "Website development", thumb: "/work/thumbs/icofc.webp", image: "/work/icofc.png" },
  { title: "IPO", businessType: "Privatization", service: "Website development", thumb: "/work/thumbs/ipo.webp", image: "/work/ipo.png" },
  { title: "Lorestan Power", businessType: "Power distribution", service: "Website development", thumb: "/work/thumbs/ledc.webp", image: "/work/ledc.png" },
  { title: "Lavan", businessType: "Refinery", service: "Website development", thumb: "/work/thumbs/lavan.webp", image: "/work/lavan.png" },
  { title: "Pezeshki", businessType: "Medical school", service: "Website development", thumb: "/work/thumbs/pezeshki.webp", image: "/work/pezeshki.png" },
  { title: "Rasht Council", businessType: "City council", service: "Website development", thumb: "/work/thumbs/shorarasht.webp", image: "/work/shorarasht.png" },
  { title: "Yazd Power", businessType: "Power distribution", service: "Website development", thumb: "/work/thumbs/yed.webp", image: "/work/yed.png" },
  { title: "Shahrekord News", businessType: "Newsroom", service: "Website development", thumb: "/work/thumbs/shahrekord-news.webp", image: "/work/shahrekord-news.png" },
] as const

export function archiveSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export const site = {
  name: "AStudio",
  email: "hello@astudio.dev",
  description:
    "We design, build, launch, and train teams to run websites that help businesses grow.",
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
    title: "Websites that help businesses grow, and teams that can run them.",
    lede: "For founders and small teams who need a professional website, a clear handoff, and support after launch.",
    secondaryCta: {
      label: "See the work",
      href: "#work",
    },
    scrollHint: "Scroll to explore",
  },
  intro: {
    id: "studio",
    kicker: ["Clear ideas,", "built to last."],
    statement:
      "We are a small web studio that designs, builds, launches, and supports websites for growing businesses. Every project ends the same way: a fast site that explains the offer, and a team that knows how to keep it current.",
    link: { label: "How we work", href: "#process" },
  },
  featured: {
    id: "work",
    eyebrow: "Featured work",
    title: "Real businesses. Sites they can run.",
    lede: "A few recent websites and products, each shaped around what the business needed to explain.",
    more: { label: "Browse all projects", href: "/work" },
    projects: [
      {
        slug: "krets",
        title: "Krets",
        businessType: "Tattoo studio, Stockholm",
        tags: ["web", "design", "development", "booking"],
        outcome: "Artists, prices, and a booking path sit on the first screen.",
        image: "/work/cards/krets.webp",
        full: "/work/krets.jpg",
        imageAlt: "Krets Tattoo homepage",
      },
      {
        slug: "cleanroad",
        title: "Clean Road",
        businessType: "Industrial manufacturer",
        tags: ["web", "development", "launch"],
        outcome: "The factory, the product line, and a dealer enquiry share one homepage.",
        image: "/work/cards/cleanroad.webp",
        full: "/work/cleanroad.jpg",
        imageAlt: "Clean Road homepage",
      },
      {
        slug: "hammurabi",
        title: "Hamurabi Iraq",
        businessType: "Legal studio",
        tags: ["strategy", "web", "development"],
        outcome: "Companies entering Iraq see the offer, the steps, and a direct contact.",
        image: "/work/cards/hammurabi.webp",
        full: "/work/hammurabi.jpg",
        imageAlt: "Hamurabi Iraq homepage",
      },
      {
        slug: "bellboy",
        title: "Bellboy",
        businessType: "Villa services",
        tags: ["web", "product", "mobile"],
        outcome: "Shop, cleaning, and conversation live in one simple path for the stay.",
        image: "/work/cards/bellboy.webp",
        full: "/work/bellboy.png",
        imageAlt: "Bellboy website on desktop and phone",
      },
      {
        slug: "vod",
        title: "VOD",
        businessType: "Video platform",
        tags: ["product", "design", "development"],
        outcome: "A channel home and a publisher desk for video, search, and numbers.",
        image: "/work/cards/vod.webp",
        full: "/work/vod.png",
        imageAlt: "VOD platform and publisher panel",
      },
      {
        slug: "sanjabak",
        title: "Sanjabak",
        businessType: "Publisher dashboard",
        tags: ["dashboard", "design", "development"],
        outcome: "Sales, messages, and an Excel export sit on one desk.",
        image: "/work/cards/sanjabak.webp",
        full: "/work/sanjabak.png",
        imageAlt: "Sanjabak publisher dashboard",
      },
    ],
  },
  services: {
    id: "services",
    eyebrow: "Services",
    title: "The whole path, from the first pages to life after launch.",
    note: "Discovery and strategy are part of every website project, before design begins.",
    items: [
      {
        number: "01",
        title: "Website Development",
        text: "Design and build a custom website around how the business actually works.",
        points: ["Discovery", "Design", "Build"],
      },
      {
        number: "02",
        title: "Website Training",
        text: "Show the team how to edit content, use the site, and publish updates.",
        points: ["Editing", "Publishing", "Handoff"],
      },
      {
        number: "03",
        title: "Launch and Setup",
        text: "Prepare the domain, hosting, and technical setup, then hand over a live site.",
        points: ["Domain", "Hosting", "Go live"],
      },
      {
        number: "04",
        title: "Ongoing Support",
        text: "Fix issues, publish updates, and improve the site after it is live.",
        points: ["Fixes", "Updates", "Growth"],
      },
    ],
  },
  process: {
    id: "process",
    eyebrow: "Process",
    title: "A clear route from first conversation to launch.",
    steps: [
      {
        number: "01",
        title: "Plan",
        text: "Understand the business and audience, then agree on the content and structure the first version needs.",
      },
      {
        number: "02",
        title: "Design and build",
        text: "Shape the pages around the offer, develop the site, and prepare it for launch.",
      },
      {
        number: "03",
        title: "Launch and support",
        text: "Connect the domain, prepare the team to run the site, and stay available for fixes and improvements.",
      },
    ],
  },
  support: {
    id: "support",
    eyebrow: "Training and support",
    title: "The website is ready when the team can run it.",
    marquee: ["Design", "Build", "Train", "Launch", "Support"],
    paragraphs: [
      "Training is part of the work. The team learns how to edit, publish, and use the site before it is treated as finished.",
      "Support stays after launch, for fixes, updates, and the next improvement, so the business is not left alone with a new website.",
    ],
  },
  closing: {
    id: "start",
    eyebrow: "A new project",
    title: "Let's start a conversation.",
    text: "Tell us about the business, the current website, and when you want to launch.",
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
    imageAlt: `${project.title} project preview`,
    outcome: null,
    tags: [],
  }
}

export type Archive = typeof archive
