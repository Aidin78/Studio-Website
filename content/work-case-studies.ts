type CaseStudyImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type WorkCaseStudy = {
  title: string
  summary: string
  /** One sentence set large at the top of the overview. */
  statement: string
  client: string
  year: string
  location: string
  industry: string
  services: readonly string[]
  languages: readonly string[]
  stack: readonly string[]
  /** Domain shown in the browser frames, e.g. "kretsdesign.se". */
  domain: string
  live?: { url: string; label: string }
  launchNote?: string
  brief: string
  approach: string
  identity: string
  palette: readonly { name: string; hex: string }[]
  typography: readonly { family: string; role: string; sample: string }[]
  stats: readonly { value: number; suffix?: string; label: string }[]
  reel: { mp4: string; webm?: string; poster: string; width: number; height: number; caption: string }
  photos: readonly { src: string; alt: string; width: number; height: number }[]
  screens: readonly (CaseStudyImage & { caption: string })[]
  mobileScreens: readonly (CaseStudyImage & { caption: string })[]
  fullHomepage: CaseStudyImage
  homepageSections: readonly { title: string; description: string }[]
  decisions: readonly {
    title: string
    description: string
    image: CaseStudyImage
  }[]
  /** A few screens of the staff tools behind the public site, shown after the mobile screens. */
  backOffice?: {
    statement: string
    description: string
    /** Small print under the screens, e.g. the panel's language. */
    note: string
    screens: readonly (CaseStudyImage & { caption: string })[]
  }
  outcome: string
  implementation: readonly { technology: string; purpose: string }[]
}

export const workCaseStudies: Readonly<Record<string, WorkCaseStudy | undefined>> = {
  krets: {
    title: "Krets Tattoo",
    summary:
      "A bilingual website redesign for a Stockholm tattoo studio that connects choosing an artist with sending a booking request.",
    statement: "Five artists, one studio, and a booking request that arrives with everything the team needs to reply.",
    client: "Krets Tattoo",
    year: "2026",
    location: "Midsommarkransen, Stockholm",
    industry: "Tattoo studio",
    services: ["Web design", "Development", "Bilingual content", "Booking flow"],
    languages: ["Swedish", "English"],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Embla Carousel", "Resend"],
    domain: "kretsdesign.se",
    launchNote: "Launching soon",
    brief:
      "Krets is a tattoo studio in Midsommarkransen, Stockholm, with five artists working across different styles. Visitors need to see who could bring their idea to life, understand costs and studio policies, and give the team enough information to follow up.",
    approach:
      "Visitors can start by exploring artists or go straight to the booking form. Artist profiles, portfolios, and flash designs give them several ways to find a style they like. A persistent booking button keeps the form within reach on mobile.",
    identity:
      "Close-up tattoo photography and arched portraits carry the personality of the studio. Fraunces gives the headlines character, while Manrope keeps practical information easy to scan. Pink marks the main booking actions against the deep green and cream backgrounds.",
    palette: [
      { name: "Deep green", hex: "#0E2622" },
      { name: "Pink", hex: "#FAB3B3" },
      { name: "Cream", hex: "#FBF5EE" },
      { name: "Teal", hex: "#19A687" },
    ],
    typography: [
      {
        family: "Fraunces",
        role: "Headlines",
        sample: "Choose an artist. Book a session.",
      },
      {
        family: "Manrope",
        role: "Interface and body",
        sample: "Tell us about your idea, placement, and availability.",
      },
    ],
    stats: [
      { value: 5, label: "Resident artists" },
      { value: 2, label: "Languages" },
      { value: 99, label: "Portfolio pieces" },
      { value: 14, label: "Flash designs" },
      { value: 12, label: "Page types" },
    ],
    reel: {
      mp4: "/work/krets/krets-reel.mp4",
      webm: "/work/krets/krets-reel.webm",
      poster: "/work/krets/krets-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the homepage to an artist’s portfolio, a booking request, and the flash designs.",
    },
    photos: [
      { src: "/work/krets/photos/shop-hands.webp", alt: "Hands at work in the Krets studio", width: 690, height: 423 },
      { src: "/work/krets/photos/shop-interior.webp", alt: "Krets studio interior", width: 900, height: 675 },
      { src: "/work/krets/photos/shop-station.webp", alt: "Tattoo station at Krets", width: 900, height: 1070 },
      { src: "/work/krets/photos/shop-tattooing.webp", alt: "Tattooing in progress at Krets", width: 900, height: 904 },
      { src: "/work/krets/photos/artists-christel.webp", alt: "Portrait of artist Christel", width: 568, height: 701 },
      { src: "/work/krets/photos/artists-lisette.webp", alt: "Portrait of artist Lisette", width: 900, height: 1141 },
      { src: "/work/krets/photos/artists-lorenzo.webp", alt: "Portrait of artist Lorenzo", width: 900, height: 904 },
      { src: "/work/krets/photos/artists-nelson.webp", alt: "Portrait of artist Nelson", width: 900, height: 740 },
      { src: "/work/krets/photos/artists-sarah.webp", alt: "Portrait of artist Sarah", width: 819, height: 850 },
      { src: "/work/krets/photos/work-christel-01.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 981 },
      { src: "/work/krets/photos/work-christel-08.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1054 },
      { src: "/work/krets/photos/work-lisette-06.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1200 },
      { src: "/work/krets/photos/work-lisette-17.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1200 },
      { src: "/work/krets/photos/work-lisette-27.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1200 },
      { src: "/work/krets/photos/work-lorenzo-06.webp", alt: "Tattoo work from the Krets portfolio", width: 731, height: 680 },
      { src: "/work/krets/photos/work-lorenzo-13.webp", alt: "Tattoo work from the Krets portfolio", width: 710, height: 734 },
      { src: "/work/krets/photos/work-lorenzo-20.webp", alt: "Tattoo work from the Krets portfolio", width: 678, height: 658 },
      { src: "/work/krets/photos/work-nelson-06.webp", alt: "Tattoo work from the Krets portfolio", width: 787, height: 1400 },
      { src: "/work/krets/photos/work-nelson-13.webp", alt: "Tattoo work from the Krets portfolio", width: 787, height: 1400 },
      { src: "/work/krets/photos/work-nelson-20.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1178 },
      { src: "/work/krets/photos/work-nelson-28.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 900 },
      { src: "/work/krets/photos/work-sarah-03.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1238 },
      { src: "/work/krets/photos/work-sarah-10.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1200 },
      { src: "/work/krets/photos/work-sarah-17.webp", alt: "Tattoo work from the Krets portfolio", width: 900, height: 1200 },
      { src: "/work/krets/photos/flash-christel-12.webp", alt: "Flash design from the Krets collection", width: 900, height: 900 },
      { src: "/work/krets/photos/flash-christel-15.webp", alt: "Flash design from the Krets collection", width: 900, height: 900 },
      { src: "/work/krets/photos/flash-lisette-05.webp", alt: "Flash design from the Krets collection", width: 900, height: 1200 },
      { src: "/work/krets/photos/flash-lisette-13.webp", alt: "Flash design from the Krets collection", width: 900, height: 1200 },
      { src: "/work/krets/photos/flash-lisette-23.webp", alt: "Flash design from the Krets collection", width: 900, height: 1273 },
    ],
    screens: [
      {
        src: "/work/krets/artist-portfolio.webp",
        alt: "Nelson’s selected work gallery of colour and black-and-grey tattoos",
        width: 2400,
        height: 1500,
        caption: "Portfolios let the work do the talking",
      },
      {
        src: "/work/krets/artist-profile.webp",
        alt: "Nelson’s artist profile with portrait, biography, tattoo styles, and a booking link",
        width: 2400,
        height: 1500,
        caption: "An artist profile carries its own booking link",
      },
      {
        src: "/work/krets/aftercare.webp",
        alt: "Krets aftercare page showing four stages of tattoo healing above care cards",
        width: 2400,
        height: 1500,
        caption: "Aftercare explained as a healing timeline",
      },
    ],
    mobileScreens: [
      {
        src: "/work/krets/mobile-home.webp",
        alt: "Krets mobile homepage with the headline and booking buttons",
        width: 1170,
        height: 2532,
        caption: "Homepage",
      },
      {
        src: "/work/krets/mobile-artist.webp",
        alt: "Nelson’s artist profile on mobile with the persistent Book now button",
        width: 1170,
        height: 2532,
        caption: "Artist profile",
      },
      {
        src: "/work/krets/mobile-booking.webp",
        alt: "Krets booking form on mobile with artist selection",
        width: 1170,
        height: 2532,
        caption: "Booking request",
      },
      {
        src: "/work/krets/mobile-menu.webp",
        alt: "Open mobile navigation with the main links and studio information cards",
        width: 1170,
        height: 2532,
        caption: "Navigation",
      },
    ],
    fullHomepage: {
      src: "/work/krets/home-full.webp",
      alt: "Complete Krets Tattoo homepage from the opening artwork through artist profiles, tattoo galleries, booking steps, pricing, FAQs, studio location, and footer",
      width: 1440,
      height: 9985,
    },
    homepageSections: [
      {
        title: "Meet the studio",
        description:
          "The opening puts artist discovery and booking side by side, with tattoo work from the team setting the tone.",
      },
      {
        title: "Find a style",
        description:
          "Artist cards, a filterable portfolio, and available flash designs offer different ways to explore the work.",
      },
      {
        title: "Understand the process",
        description:
          "The booking steps, pricing, hygiene information, and FAQs answer practical questions before visitors send a request.",
      },
      {
        title: "Plan the visit",
        description: "Studio photos, location details, and a final booking link close the page.",
      },
    ],
    decisions: [
      {
        title: "Help visitors choose an artist",
        description:
          "The directory shows each artist's style and a short introduction at a glance. Profiles go further with portfolios and available flash designs. A booking link on each profile carries the artist into the form, and visitors can also ask the studio to help them choose.",
        image: {
          src: "/work/krets/artists.webp",
          alt: "Krets artist directory showing portraits and tattoo styles for Nelson, Christel, and Sarah",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Give the studio enough information to reply",
        description:
          "The form asks about the idea, placement, size, and availability, with optional reference images. Booking fees and studio policies sit next to the form. The page explains that the studio will follow up with a suggested artist, dates, and an estimate.",
        image: {
          src: "/work/krets/booking.webp",
          alt: "Krets booking form with artist selection, tattoo idea fields, and a panel explaining studio policies",
          width: 2400,
          height: 1500,
        },
      },
    ],
    outcome:
      "The finished build takes visitors from choosing a style to submitting a request in Swedish or English. A structured enquiry brings together the preferred artist, tattoo idea, placement, availability, and any reference images. Preparation and aftercare guides support the visit beyond the booking form.",
    implementation: [
      {
        technology: "Next.js · TypeScript",
        purpose:
          "Locale-specific URLs keep Swedish and English pages shareable. The language switch stays on the equivalent page, and the sitemap includes both versions.",
      },
      {
        technology: "React · Tailwind CSS",
        purpose:
          "Shared page components adapt the artist directory, galleries, and booking form to mobile and desktop.",
      },
      {
        technology: "Embla Carousel",
        purpose: "Artist portfolios support horizontal browsing and a larger view of individual images.",
      },
      {
        technology: "Next.js Server Actions · Resend",
        purpose:
          "A server action validates booking fields and reference images, then uses Resend to send the request and attachments to the studio.",
      },
    ],
  },
}
