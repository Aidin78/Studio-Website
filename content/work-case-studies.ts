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
  /** Heading over the photo marquee; defaults to the studio-photography line. */
  photosTitle?: string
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
    services: ["Web design", "Development", "Back end and admin panel", "Launch and support", "Bilingual content", "Booking flow"],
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
  cleanroad: {
    title: "Clean Road",
    summary:
      "A bilingual website, trader portal, and staff panel for a Mashhad detergent manufacturer, built so a product enquiry or partnership request reaches the sales team with everything needed to follow up.",
    statement: "Thirteen products, one plant, and a partnership request that turns into a lead and a trader account.",
    client: "Clean Road Industrial Group",
    year: "2026",
    location: "Mashhad, Iran",
    industry: "Detergent and personal care manufacturing",
    services: ["Web design", "Development", "Back end and staff panel", "Launch and support", "Bilingual content", "Trader portal, CRM and support desk"],
    languages: ["Persian", "English"],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Payload CMS 3", "PostgreSQL", "next-intl"],
    domain: "groupofroad.com",
    launchNote: "Launching soon",
    brief:
      "Clean Road Industrial Group (Gostaresh Behdasht Sanat Pars Shargh Co.) has made home cleaning and personal care products in Mashhad since 2011, sold under the CLEAN ROAD brand through distributors in Iran and abroad. The site had to present the range to shoppers and trade buyers, explain how to become a partner, and give the sales team one place to follow every enquiry.",
    approach:
      "The public site is built around the product range and the partnership path, in Persian (right to left) and English (left to right) from one set of templates. Behind it, a cooperation application creates a CRM lead, and a new applicant also gets a pending trader account to follow the review. Once approved, traders get their own portal for announcements, sales files, and support tickets, while staff manage the catalog, leads, tickets, and live chats from one panel.",
    identity:
      "A fixed plant navy carries the hero, the partnership bands, and the trader portal, with a lighter sky blue for figures and rules on it. Square corners, ruled lines, and bottle cutouts on a moving production line give the pages an industrial feel. Geist sets the English pages and Peyda the Persian ones, so each language has a typeface designed for it.",
    palette: [
      { name: "Plant navy", hex: "#04223F" },
      { name: "Clean Road blue", hex: "#073B70" },
      { name: "Signal blue", hex: "#2E86C9" },
      { name: "Sky", hex: "#7AB6EE" },
      { name: "Steel", hex: "#E3E9F0" },
    ],
    typography: [
      {
        family: "Geist",
        role: "English pages",
        sample: "Made in Mashhad, supplied direct from the plant.",
      },
      {
        family: "Peyda",
        role: "Persian pages",
        sample: "محصولات شوینده و بهداشتی کلین رود",
      },
    ],
    stats: [
      { value: 13, label: "Products" },
      { value: 4, label: "Product lines" },
      { value: 9, label: "Cleaning guides" },
      { value: 2, label: "Languages" },
      { value: 15, label: "Panel help topics" },
    ],
    reel: {
      mp4: "/work/cleanroad/cleanroad-reel.mp4",
      webm: "/work/cleanroad/cleanroad-reel.webm",
      poster: "/work/cleanroad/cleanroad-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the homepage to the catalog, a product page, and the partnership application.",
    },
    photosTitle: "Pack shots and styled scenes for every line.",
    photos: [
      { src: "/work/cleanroad/photos/scene-dish-washing-liquid.webp", alt: "CLEAN ROAD dishwashing liquid on a marble counter", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-glass-cleaner.webp", alt: "CLEAN ROAD glass cleaner spray bottle", width: 900, height: 1054 },
      { src: "/work/cleanroad/photos/scene-hand-wash-1.webp", alt: "Turquoise CLEAN ROAD hand wash bottle beside limes and towels", width: 900, height: 900 },
      { src: "/work/cleanroad/photos/pack-laundry-liquid.webp", alt: "CLEAN ROAD laundry liquid bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/scene-glass-cleaner.webp", alt: "CLEAN ROAD glass cleaner by a sunny window", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-dishwasher-gel.webp", alt: "CLEAN ROAD dishwasher gel bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/scene-hair-and-body-shampoo.webp", alt: "CLEAN ROAD shampoo and body wash with mango and honeycomb", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-stone-surface-cleaner.webp", alt: "CLEAN ROAD stone surface cleaner bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/scene-hand-wash-3.webp", alt: "Blue CLEAN ROAD hand wash bottle among splashing water", width: 900, height: 822 },
      { src: "/work/cleanroad/photos/pack-pump-hand-wash.webp", alt: "CLEAN ROAD liquid hand soap pump bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/scene-laundry-liquid.webp", alt: "CLEAN ROAD laundry liquid in a laundry room", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-baby-laundry-liquid.webp", alt: "CLEAN ROAD baby laundry liquid bottle", width: 900, height: 1200 },
      { src: "/work/cleanroad/photos/scene-hand-wash-5.webp", alt: "Pink CLEAN ROAD hand wash bottle among rose petals", width: 900, height: 822 },
      { src: "/work/cleanroad/photos/pack-surface-cleaner-gel.webp", alt: "CLEAN ROAD surface cleaner gel bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/scene-pump-hand-wash.webp", alt: "CLEAN ROAD liquid hand soap beside a bathroom basin", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-hair-and-body-shampoo.webp", alt: "CLEAN ROAD hair and body shampoo bottle", width: 900, height: 1350 },
      { src: "/work/cleanroad/photos/pack-dish-washing-liquid.webp", alt: "CLEAN ROAD dishwashing liquid bottle", width: 900, height: 900 },
      { src: "/work/cleanroad/photos/pack-hand-wash.webp", alt: "CLEAN ROAD hand wash bottles", width: 900, height: 600 },
    ],
    screens: [
      {
        src: "/work/cleanroad/product.webp",
        alt: "CLEAN ROAD Hand Wash product page with an image gallery, claims, and packaging details",
        width: 2400,
        height: 1500,
        caption: "Each product page answers what a trade buyer asks",
      },
      {
        src: "/work/cleanroad/about.webp",
        alt: "About page with the company slogan, a stage of CLEAN ROAD bottles, and factory figures",
        width: 2400,
        height: 1500,
        caption: "The factory introduced through its own figures",
      },
      {
        src: "/work/cleanroad/blog.webp",
        alt: "Cleaning guides index with category filters and cover images",
        width: 2400,
        height: 1500,
        caption: "Cleaning guides linked to the products they use",
      },
    ],
    mobileScreens: [
      {
        src: "/work/cleanroad/mobile-home.webp",
        alt: "CLEAN ROAD mobile homepage with the navy hero headline and bottles on the production line",
        width: 1170,
        height: 2532,
        caption: "Homepage",
      },
      {
        src: "/work/cleanroad/mobile-products.webp",
        alt: "Mobile product catalog with category filters and product cards",
        width: 1170,
        height: 2532,
        caption: "Catalog",
      },
      {
        src: "/work/cleanroad/mobile-product.webp",
        alt: "Hand Wash product page on mobile with its gallery and title",
        width: 1170,
        height: 2532,
        caption: "Product",
      },
      {
        src: "/work/cleanroad/mobile-menu.webp",
        alt: "Open mobile navigation with the main site links",
        width: 1170,
        height: 2532,
        caption: "Navigation",
      },
    ],
    fullHomepage: {
      src: "/work/cleanroad/home-full.webp",
      alt: "Complete CLEAN ROAD English homepage from the hero through plant figures, product lines, partnership, quality, the featured range, cleaning guides, the sales band, and footer",
      width: 1440,
      height: 10190,
    },
    homepageSections: [
      {
        title: "The plant and the range",
        description:
          "A navy hero with bottles moving along a production line, followed by the plant’s figures: annual capacity, provinces in the network, export countries, products, and years in production.",
      },
      {
        title: "Product lines",
        description:
          "Four lines, from kitchen care to laundry, scroll past a sticky heading while each line’s bottles fan out.",
      },
      {
        title: "Partnership and quality",
        description:
          "What distributors get from working with the factory, then an inspection line that checks off the reasons to trust the product and its licences.",
      },
      {
        title: "Featured range and guides",
        description:
          "A pinned showroom presents one product at a time, followed by news when there is any, cleaning and personal care guides, and a closing band with the sales line, email, and application.",
      },
    ],
    decisions: [
      {
        title: "Let trade buyers browse the whole range",
        description:
          "The catalog filters by product line and searches by name, and every product page carries the claims, sizes, and packaging details a distributor needs before calling. Where a guide uses the product, the page links to it.",
        image: {
          src: "/work/cleanroad/products.webp",
          alt: "CLEAN ROAD product catalog with product line filters and a grid of pack shots",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Turn a partnership request into an account",
        description:
          "The cooperation page explains the partnership models next to the application form. Sending it creates a lead for the sales team. A first-time applicant also gets a pending trader account, activated by email, to follow the review until it is approved.",
        image: {
          src: "/work/cleanroad/cooperation.webp",
          alt: "Business cooperation page introducing partnership models beside product photography",
          width: 2400,
          height: 1500,
        },
      },
    ],
    backOffice: {
      statement: "Behind the site, one place for traders and one for staff.",
      description:
        "Approved traders sign in to a portal for announcements, sales files, and tickets. Staff work in a panel that edits the same catalog the site shows, follows leads from the forms and the chatbot through to a result, and answers tickets and live chats. Each staff account only sees the sections it is given.",
      note: "The trader portal is available in English and Persian. The staff panel is in Persian. The lead shown is a fictional enquiry.",
      screens: [
        {
          src: "/work/cleanroad/panel/trader-dashboard.webp",
          alt: "Trader portal dashboard with a welcome banner, counts of announcements, files, and tickets, and the latest announcements and files",
          width: 2400,
          height: 1500,
          caption: "Trader portal dashboard",
        },
        {
          src: "/work/cleanroad/panel/panel-lead.webp",
          alt: "A sample lead in the Persian staff panel with the submitted message, status buttons, a follow-up date, and staff notes",
          width: 2400,
          height: 1500,
          caption: "A lead with its status, follow-up, and notes",
        },
        {
          src: "/work/cleanroad/panel/panel-product-edit.webp",
          alt: "Product editor in the Persian staff panel with Persian and English fields side by side",
          width: 2400,
          height: 1500,
          caption: "Products edited in both languages side by side",
        },
      ],
    },
    outcome:
      "The finished build serves the catalog, guides, and partnership path in Persian and English from one set of templates. Every contact form, cooperation application, and chatbot hand-off lands in the CRM as a new lead that staff move through statuses and schedule follow-ups for. Approved traders reach announcements, files, and the support desk from their own portal, and staff answer tickets and live chats from the panel.",
    implementation: [
      {
        technology: "Next.js · next-intl",
        purpose:
          "Persian and English share the same templates under locale-prefixed URLs, with the layout switching between right-to-left and left-to-right and each language preloading its own fonts, with script fallbacks where needed.",
      },
      {
        technology: "Payload CMS · PostgreSQL",
        purpose:
          "Products, guides, pages, and company details live in Payload, edited through a custom staff panel with per-section permissions and an audit log.",
      },
      {
        technology: "Tailwind CSS · Motion",
        purpose:
          "Shared design tokens drive light and dark themes, and scroll-linked sections stack and pin across the homepage, with motion reduced for visitors who ask for it.",
      },
      {
        technology: "CRM · Tickets · Live chat",
        purpose:
          "Forms and the chatbot create leads tied to contacts. Traders open tickets with attachments, and visitors can reach an online staff member through live chat.",
      },
      {
        technology: "S3-compatible storage · Email",
        purpose:
          "Uploads go to object storage, and account activation, approval, and ticket replies can be sent by email.",
      },
    ],
  },
  hammurabi: {
    title: "Hamurabi Iraq",
    summary:
      "A five-language website and content panel for a Baghdad legal firm that helps foreign companies enter Iraq, from company registration to licences and banking.",
    statement: "Twelve services, five languages, and a clear path for a foreign company to start working in Iraq.",
    client: "Hamurabi Iraq",
    year: "2026",
    location: "Baghdad, Iraq",
    industry: "Legal and market-entry services",
    services: ["Web design", "Development", "Back end and content panel", "Launch and support", "Multilingual content"],
    languages: ["English", "Arabic", "Persian", "German", "French"],
    stack: ["Laravel 11", "PHP 8.2", "Blade", "MySQL", "GSAP"],
    domain: "hmriraq.com",
    launchNote: "Redesign in progress",
    brief:
      "Hamurabi Iraq advises companies that want to register, operate, and protect their business in Iraq, often without a local office of their own. The firm needed a site that explains its services to clients in several languages, earns trust before the first call, and turns interest from abroad into a structured enquiry.",
    approach:
      "The redesign leads with the firm’s offer and a direct way to get in touch, then explains why a foreign company can work in Iraq without a physical presence. Services, an eight-step path to market entry, and a guide to Iraq answer the questions a client asks before getting in touch. A dedicated page for international companies collects the details the team needs to reply.",
    identity:
      "Deep night navy and champagne set a calm, formal tone for a legal practice. A hand-drawn handshake draws itself in as the page loads, while scales, seals, and other legal icons fade into view around it. Fraunces gives the English, German, and French headlines a classic serif voice, Manrope keeps their interface readable, and Morabba sets the Arabic and Persian pages.",
    palette: [
      { name: "Night", hex: "#0E1726" },
      { name: "Navy", hex: "#17233A" },
      { name: "Champagne", hex: "#D8C39A" },
      { name: "Ivory", hex: "#F6F2EA" },
    ],
    typography: [
      {
        family: "Fraunces",
        role: "Latin-script headlines",
        sample: "Your trusted legal gateway to Iraq.",
      },
      {
        family: "Manrope",
        role: "Latin-script interface and body",
        sample: "Share your goals, sector, and preferred structure for entering Iraq.",
      },
      {
        family: "Morabba",
        role: "Arabic and Persian",
        sample: "بوابتك القانونية الموثوقة إلى العراق",
      },
    ],
    stats: [
      { value: 5, label: "Languages" },
      { value: 12, label: "Legal services" },
      { value: 50, label: "English articles" },
      { value: 8, label: "Market-entry steps" },
      { value: 14, label: "Homepage FAQs" },
    ],
    reel: {
      mp4: "/work/hammurabi/hammurabi-reel.mp4",
      webm: "/work/hammurabi/hammurabi-reel.webm",
      poster: "/work/hammurabi/hammurabi-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the homepage to the services, the international companies page, and the Arabic site.",
    },
    photosTitle: "Editorial covers for the news and the guide to Iraq.",
    photos: [
      { src: "/work/hammurabi/photos/legal-meeting.webp", alt: "Lawyers meeting a client at a desk with a Hamurabi Iraq nameplate", width: 900, height: 491 },
      { src: "/work/hammurabi/photos/france-iraq-trade.webp", alt: "Illustrated cover on the trade balance between France and Iraq", width: 900, height: 507 },
      { src: "/work/hammurabi/photos/iraqi-flag.webp", alt: "The Iraqi flag against a blue sky", width: 900, height: 675 },
      { src: "/work/hammurabi/photos/trademark.webp", alt: "A trademark register beside a gavel and the Iraqi flag", width: 900, height: 600 },
      { src: "/work/hammurabi/photos/solar-investment.webp", alt: "Business people reviewing plans beside solar panels on a rooftop in Iraq", width: 900, height: 507 },
      { src: "/work/hammurabi/photos/oil-trade.webp", alt: "Illustrated cover on Iraq’s oil trade with a handshake and an oil field", width: 900, height: 600 },
      { src: "/work/hammurabi/photos/company-law-scales.webp", alt: "Scales weighing a company building against a globe and the Iraqi flag", width: 900, height: 600 },
      { src: "/work/hammurabi/photos/iraq-syria-corridors.webp", alt: "Map of trade corridors between Iraq and Syria", width: 900, height: 507 },
      { src: "/work/hammurabi/photos/energy-markets.webp", alt: "Illustrated cover on Iraq’s energy markets for Asian companies", width: 900, height: 600 },
      { src: "/work/hammurabi/photos/people-of-iraq.webp", alt: "A crowd in a Baghdad square holding a large Iraqi flag", width: 900, height: 577 },
      { src: "/work/hammurabi/photos/economy.webp", alt: "A compass with the Iraqi flag beside rising stacks of coins", width: 900, height: 508 },
      { src: "/work/hammurabi/photos/climate.webp", alt: "A thermometer against a bright orange sky", width: 665, height: 383 },
    ],
    screens: [
      {
        src: "/work/hammurabi/services.webp",
        alt: "Hamurabi Iraq services page with numbered cards for insurance, company registration, banking, trademark, and contract services",
        width: 2400,
        height: 1500,
        caption: "Each service has its own page",
      },
      {
        src: "/work/hammurabi/service.webp",
        alt: "Company Registration in Iraq service page with a cover image, a list of other services, and a contact prompt",
        width: 2400,
        height: 1500,
        caption: "Service pages keep the next step in view",
      },
      {
        src: "/work/hammurabi/explore.webp",
        alt: "Explore Iraq guide with a chapter list beside an introduction and a photo of the Iraqi flag",
        width: 2400,
        height: 1500,
        caption: "A guide to Iraq, organised in chapters",
      },
      {
        src: "/work/hammurabi/news.webp",
        alt: "News and Insights page with a featured article on France–Iraq trade above more article covers",
        width: 2400,
        height: 1500,
        caption: "News and insights on doing business in Iraq",
      },
    ],
    mobileScreens: [
      {
        src: "/work/hammurabi/mobile-home.webp",
        alt: "Hamurabi Iraq mobile homepage with the headline, contact buttons, and handshake line art",
        width: 1170,
        height: 2532,
        caption: "Homepage",
      },
      {
        src: "/work/hammurabi/mobile-international.webp",
        alt: "For International Companies page on mobile with its headline and contact buttons",
        width: 1170,
        height: 2532,
        caption: "International companies",
      },
      {
        src: "/work/hammurabi/mobile-contact.webp",
        alt: "Contact page on mobile with the office address and phone number",
        width: 1170,
        height: 2532,
        caption: "Contact",
      },
      {
        src: "/work/hammurabi/mobile-menu.webp",
        alt: "Open mobile navigation with the main sections and the five language links",
        width: 1170,
        height: 2532,
        caption: "Navigation",
      },
    ],
    fullHomepage: {
      src: "/work/hammurabi/home-full.webp",
      alt: "Complete Hamurabi Iraq English homepage from the hero through the firm’s figures, the case for working without a local office, services, a practice-areas marquee, the market-entry path, news, FAQs, and the closing call to action",
      width: 1440,
      height: 10840,
    },
    homepageSections: [
      {
        title: "The offer",
        description:
          "A night-navy hero with the firm’s promise, a direct contact button, WhatsApp, and line art of a handshake that draws itself in.",
      },
      {
        title: "Why Hamurabi",
        description:
          "A short introduction and the firm’s figures, then why a foreign company can enter Iraq without a physical presence there.",
      },
      {
        title: "Services and the path to market",
        description:
          "The services as cards and a marquee of practice areas, then eight numbered steps from the first consultation to ongoing legal support.",
      },
      {
        title: "Insights and answers",
        description:
          "The latest articles, fourteen frequently asked questions, and a closing invitation to contact the international desk.",
      },
    ],
    decisions: [
      {
        title: "Give foreign companies one place to start",
        description:
          "The international companies page explains what the firm handles for clients abroad and sets out the same eight steps to entering the market as the homepage. Its enquiry form asks for the company, home country, sector, and current stage, so the team can reply with a concrete next step. Each enquiry is saved to the team’s inbox and emailed to the configured recipient.",
        image: {
          src: "/work/hammurabi/international-steps.webp",
          alt: "The first six market-entry steps, from the initial consultation through banking and tax setup",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Five languages, two reading directions",
        description:
          "English, German, and French read left to right, while Arabic and Persian switch the whole layout to right to left and use a typeface designed for Arabic script. Each language has its own content, so the firm can write for each audience rather than translate word for word.",
        image: {
          src: "/work/hammurabi/ar-home.webp",
          alt: "The Arabic homepage with a right-to-left layout and the handshake line art on the left",
          width: 2400,
          height: 1500,
        },
      },
    ],
    backOffice: {
      statement: "Pages, texts, and steps are editable, one language at a time.",
      description:
        "The firm’s team manages articles, services, the international companies page, and the site’s interface labels from a single panel. A language switch at the top sets which version of the site they are editing, and enquiries and contact messages arrive in their own inboxes.",
      note: "The content panel is in Persian. Screens show the English content being edited.",
      screens: [
        {
          src: "/work/hammurabi/admin/admin-steps.webp",
          alt: "The market-entry steps listed in the Persian content panel, with edit and delete actions",
          width: 2400,
          height: 1500,
          caption: "Market-entry steps, ordered and editable",
        },
        {
          src: "/work/hammurabi/admin/admin-site-texts.webp",
          alt: "Site texts editor in the Persian content panel with fields for the English labels",
          width: 2400,
          height: 1500,
          caption: "Interface labels, per language",
        },
        {
          src: "/work/hammurabi/admin/admin-international.webp",
          alt: "International companies page editor with the hero title, subtitle, and WhatsApp number",
          width: 2400,
          height: 1500,
          caption: "The international companies page editor",
        },
      ],
    },
    outcome:
      "The redesign gives Hamurabi Iraq one site for clients in five languages, with Arabic and Persian laid out right to left. Visitors can move from the firm’s offer to a service, the market-entry steps, and an enquiry form shaped for foreign companies. The team edits page content, services, articles, steps, and interface labels in each language from one panel.",
    implementation: [
      {
        technology: "Laravel · Blade",
        purpose:
          "Server-rendered pages under a language prefix for each of the five languages, with the layout switching direction for Arabic and Persian.",
      },
      {
        technology: "MySQL · Content panel",
        purpose:
          "Pages, services, articles, the international companies page, and the interface labels are stored per language and edited from the panel, with permissions and an activity log.",
      },
      {
        technology: "GSAP · ScrollTrigger",
        purpose:
          "Line art draws in on load, headings reveal word by word, and on wide screens the homepage steps scroll sideways. All of it stays still for visitors who prefer reduced motion.",
      },
      {
        technology: "Forms · Email",
        purpose:
          "Contact messages and international enquiries are validated and saved, and enquiries are emailed to the configured recipient.",
      },
    ],
  },
  bellboy: {
    title: "Bellboy",
    summary:
      "A mobile-first ordering app and staff panel for a villa concierge service, bringing groceries, food trays, cleaning, on-site services, and support into one place.",
    statement: "Six services for villa hosts and guests, one bottom bar, and a checkout that fits on a phone.",
    client: "Bellboy",
    year: "2026",
    location: "Kordan, Iran",
    industry: "Villa concierge services",
    services: ["Web design", "Development", "Back end and staff panel", "Launch and support", "Checkout flows"],
    languages: ["Persian"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    domain: "bellboy.app",
    launchNote: "Ordering app and staff panel",
    brief:
      "Bellboy serves the villa areas around Kordan, where hosts and their guests need groceries, ready meals, cleaning before arrival, and help on site. The brand splits this into separate services, each with its own name, from Bell Shop to Bell Clean and Bell Guide. The interface had to make many services feel like one product and keep every order short enough to place on a phone.",
    approach:
      "Every service shares one header, one cart, and one checkout pattern: a numbered step bar takes an order from the items to the location, a delivery time, the invoice, and payment. The location is picked on a map that warns when an address is outside the service area. Visitors sign in with a mobile number and a one-time code, and the team works in a separate panel for orders, products, users, and messages.",
    identity:
      "Mint green on white, heavy black rules, and outlined cards give the interface a confident, graphic look. Each service pairs its Persian name with an English wordmark in Lobster, and Yekan Bakh carries the Persian interface. Yellow is kept for live order status and red for cancellations and errors.",
    palette: [
      { name: "Mint", hex: "#48FDBC" },
      { name: "Mint wash", hex: "#E6FFF6" },
      { name: "Ink", hex: "#1F2024" },
      { name: "Slate", hex: "#97A0A8" },
      { name: "Signal yellow", hex: "#FFFF00" },
      { name: "Alert red", hex: "#EE283B" },
    ],
    typography: [
      {
        family: "Yekan Bakh",
        role: "Persian interface",
        sample: "تجربه‌ای شگفت‌انگیز در اقامت ویلا",
      },
      {
        family: "Lobster",
        role: "Service wordmarks",
        sample: "Bell Shop · Bell Clean · Bell Guide",
      },
    ],
    stats: [
      { value: 55, label: "Screens" },
      { value: 6, label: "Services" },
      { value: 14, label: "Shop and checkout screens" },
      { value: 13, label: "Cleaning screens" },
      { value: 4, label: "Staff panel tables" },
    ],
    reel: {
      mp4: "/work/bellboy/bellboy-reel.mp4",
      webm: "/work/bellboy/bellboy-reel.webm",
      poster: "/work/bellboy/bellboy-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the homepage to the shop, checkout, a cleaning booking, the taste pyramid, and support chat.",
    },
    photosTitle: "Food, supplies, and services across the catalog.",
    photos: [
      { src: "/work/bellboy/photos/banner-1.webp", alt: "Autumn snack tray with pastries and sushi", width: 707, height: 398 },
      { src: "/work/bellboy/photos/product-stew.webp", alt: "Ready-to-heat gheymeh stew", width: 900, height: 900 },
      { src: "/work/bellboy/photos/service-1.webp", alt: "A cleaner in yellow gloves cleaning a floor", width: 656, height: 246 },
      { src: "/work/bellboy/photos/product-heram-1.webp", alt: "Round tray of nuts and dried fruit", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-bread.webp", alt: "Fresh breakfast pastries", width: 900, height: 900 },
      { src: "/work/bellboy/photos/banner-2.webp", alt: "Fruit and charcuterie platter", width: 598, height: 342 },
      { src: "/work/bellboy/photos/product-drinks.webp", alt: "Cold drinks on ice", width: 900, height: 900 },
      { src: "/work/bellboy/photos/service-3.webp", alt: "Pool cleaning at a villa", width: 636, height: 246 },
      { src: "/work/bellboy/photos/product-heram-2.webp", alt: "Snack box with compartments of nuts and sweets", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-clean.webp", alt: "Cleaning spray and sponge", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-fruit.webp", alt: "Basket of seasonal fruit", width: 900, height: 900 },
      { src: "/work/bellboy/photos/service-2.webp", alt: "Towels being loaded into a washing machine", width: 636, height: 246 },
      { src: "/work/bellboy/photos/product-heram-3.webp", alt: "Wooden tray of fruit and nuts", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-tea.webp", alt: "Tea and coffee for guests", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-big.webp", alt: "A ready meal in a takeaway container", width: 900, height: 675 },
      { src: "/work/bellboy/photos/product-milk.webp", alt: "Bottle of fresh milk", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-disposable.webp", alt: "Disposable cups, plates, and napkins", width: 900, height: 900 },
      { src: "/work/bellboy/photos/product-water.webp", alt: "Bottle of mineral water", width: 900, height: 900 },
    ],
    screens: [
      {
        src: "/work/bellboy/shop.webp",
        alt: "Bell Shop with banner carousels, category icons, and product cards with add buttons",
        width: 2400,
        height: 1500,
        caption: "Bell Shop: banners, categories, and quick add",
      },
      {
        src: "/work/bellboy/product.webp",
        alt: "Product page for a ready-to-heat stew with its photo, description, discounted price, and order button",
        width: 2400,
        height: 1500,
        caption: "A product page with a single next step",
      },
      {
        src: "/work/bellboy/taste-pyramid.webp",
        alt: "The first tier of the build-your-own taste pyramid with three trays to choose from",
        width: 2400,
        height: 1500,
        caption: "Bell Mazeh: build a taste pyramid tier by tier",
      },
      {
        src: "/work/bellboy/guide-chat.webp",
        alt: "Bell Guide support chat with a voice message and text replies",
        width: 2400,
        height: 1500,
        caption: "Bell Guide: support chat with voice messages",
      },
    ],
    mobileScreens: [
      {
        src: "/work/bellboy/mobile-home.webp",
        alt: "Bellboy mobile homepage with the hero and the black bottom navigation bar",
        width: 1170,
        height: 2532,
        caption: "Homepage",
      },
      {
        src: "/work/bellboy/mobile-shop.webp",
        alt: "Bell Shop on mobile with a banner, category icons, and products",
        width: 1170,
        height: 2532,
        caption: "Shop",
      },
      {
        src: "/work/bellboy/mobile-clean.webp",
        alt: "Cleaning packages on mobile with a step bar and a ticked package",
        width: 1170,
        height: 2532,
        caption: "Cleaning packages",
      },
      {
        src: "/work/bellboy/mobile-chat.webp",
        alt: "Support chat on mobile with a voice message and replies",
        width: 1170,
        height: 2532,
        caption: "Support chat",
      },
    ],
    fullHomepage: {
      src: "/work/bellboy/home-full.webp",
      alt: "Complete Bellboy homepage from the hero through the services, benefits, testimonials, branches, and footer",
      width: 1440,
      height: 4322,
    },
    homepageSections: [
      {
        title: "The promise",
        description:
          "A short hero promising a better villa stay for hosts and guests, with the brand mascot in a Bellboy cap.",
      },
      {
        title: "The services",
        description:
          "Bell Shop, Bell Mazeh, Bell Cafe, and Bell Service, each with its categories as icons and a button into the service, and Bell Rent marked as coming soon.",
      },
      {
        title: "Why Bellboy",
        description:
          "Three benefits, then a villa owner and a guest describing how they used the services.",
      },
      {
        title: "Branches",
        description: "Three offices with their addresses and phone numbers beside a map.",
      },
    ],
    decisions: [
      {
        title: "One checkout for every service",
        description:
          "Shopping, taste trays, and cleaning all use the same numbered step bar: items, location, delivery time, invoice, and payment. Once a visitor has ordered from one service, every other service already feels familiar.",
        image: {
          src: "/work/bellboy/checkout-time.webp",
          alt: "Checkout step for choosing a delivery day, with the step bar above a list of days",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Check the address before the order",
        description:
          "The location step opens a map, and an address outside the area Bellboy covers is flagged right there, before the visitor fills in a time or pays.",
        image: {
          src: "/work/bellboy/service-area.webp",
          alt: "Map picker with a pinned location and a red warning that it is outside the service area",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Keep the order in view after paying",
        description:
          "After payment the order shows its live status in yellow with a delivery countdown, above the items and the invoice, so the guest knows what is on the way and when.",
        image: {
          src: "/work/bellboy/order-status.webp",
          alt: "Order page with a yellow live-status bar and countdown above the ordered trays and the invoice",
          width: 2400,
          height: 1500,
        },
      },
    ],
    backOffice: {
      statement: "Behind the app, one panel for the team.",
      description:
        "Staff follow orders and their delivery status, keep products, prices, and stock up to date for each service, manage users, and answer the messages that come in through Bell Guide.",
      note: "The staff panel is in Persian. All rows shown are sample data.",
      screens: [
        {
          src: "/work/bellboy/panel/orders.webp",
          alt: "Orders table in the staff panel with customers, times, amounts, and statuses",
          width: 2400,
          height: 1500,
          caption: "Orders and their status",
        },
        {
          src: "/work/bellboy/panel/products.webp",
          alt: "Products table with prices, stock status, service, and category",
          width: 2400,
          height: 1500,
          caption: "Products by service, with stock",
        },
        {
          src: "/work/bellboy/panel/messages.webp",
          alt: "Messages table with senders, last reply, and reply status",
          width: 2400,
          height: 1500,
          caption: "Support messages and replies",
        },
      ],
    },
    outcome:
      "The app and staff panel cover 55 screens across six services, a shared checkout, sign-in and account pages, and tools for the staff. The layouts read right to left, with a bottom navigation bar on phones.",
    implementation: [
      {
        technology: "Next.js · TypeScript",
        purpose:
          "The ordering app brings six services into a shared checkout for items, location, delivery time, invoice, and payment.",
      },
      {
        technology: "React · Tailwind CSS",
        purpose:
          "Shared components support right-to-left layouts, mobile navigation, and dialogs for picking a location, editing addresses, and cancelling an order.",
      },
      {
        technology: "Carousels and audio playback",
        purpose: "Banner carousels in the shop and playable voice messages in the support chat.",
      },
      {
        technology: "Scrollable tables and chat threads",
        purpose: "Staff can browse long order and product tables, and guests can follow longer support conversations.",
      },
      {
        technology: "Back end and staff panel",
        purpose: "Phone sign-in with a one-time code, live order status, and staff tools for orders, products, users, and support messages.",
      },
    ],
  },
  daneshbonyan: {
    title: "Daneshbonyan",
    summary:
      "The public portal of Iran's knowledge-based companies programme: support programmes, company evaluation, searchable directories, events, and national figures in one Persian website.",
    statement: "Thousands of companies, more than a hundred support programmes, and one portal that shows each company where to start.",
    client: "Vice Presidency for Science and Technology",
    year: "2021",
    location: "Tehran, Iran",
    industry: "Government innovation programme",
    services: ["Web design", "Development", "Back end and admin panel", "Launch and support", "Responsive pages", "Data tables and charts"],
    languages: ["Persian"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    domain: "daneshbonyan.isti.ir",
    launchNote: "Live · accessible in Iran only",
    brief:
      "The knowledge-based companies programme certifies technology companies and gives them access to tax exemptions, loans, insurance support, military-service placements, and export help. Its information was spread across circulars, regulations, and separate systems. The portal had to explain the programme to a company that has never applied, guide applicants through evaluation, and give approved companies, evaluators, and investors a place to look things up.",
    approach:
      "The homepage sorts everything into four stages a company moves through: getting started, capacity building, support, and market. Each stage leads to its own pages. The reference content became searchable directories with filters: approved companies, evaluators and brokerages, products and services, and technology needs. Long rules and support programmes are split into accordions, and events run from a filterable list to a detail page with a schedule and ticket registration.",
    identity:
      "A bright cyan header and navy type give a government programme an open, modern face. Peach marks calls to action, counters, and highlights, and light washes of both colours separate the sections. Yekan Bakh carries the whole interface, from its heavy weight in headlines to the regular weight in long tables.",
    palette: [
      { name: "Navy", hex: "#063C8F" },
      { name: "Cyan", hex: "#2CCDEA" },
      { name: "Peach", hex: "#FEAF89" },
      { name: "Peach wash", hex: "#FFF3ED" },
      { name: "Ice", hex: "#DEFAFF" },
      { name: "Grey", hex: "#666666" },
    ],
    typography: [
      {
        family: "Yekan Bakh",
        role: "Persian interface, from Hairline to Fat",
        sample: "سامانه اطلاع‌رسانی رویدادهای دانش‌بنیان",
      },
    ],
    stats: [
      { value: 26, label: "Page types" },
      { value: 4, label: "Searchable directories" },
      { value: 4, label: "Stages on the homepage" },
      { value: 8, label: "Technology fields" },
    ],
    reel: {
      mp4: "/work/daneshbonyan/daneshbonyan-reel.mp4",
      webm: "/work/daneshbonyan/daneshbonyan-reel.webm",
      poster: "/work/daneshbonyan/daneshbonyan-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the homepage to the company directory, the data dashboard, events, and technology needs.",
    },
    photos: [],
    screens: [
      {
        src: "/work/daneshbonyan/technology-needs.webp",
        alt: "Technology needs directory with search, field filters, technology categories, and need cards",
        width: 2400,
        height: 1500,
        caption: "Technology needs from industry, by field and province",
      },
      {
        src: "/work/daneshbonyan/products-directory.webp",
        alt: "Products and services directory with a downloadable list and a searchable tree of technology fields",
        width: 2400,
        height: 1500,
        caption: "Approved products and services as a searchable tree",
      },
      {
        src: "/work/daneshbonyan/events.webp",
        alt: "Events directory with a featured health technology event and filters for city and topic",
        width: 2400,
        height: 1500,
        caption: "Events with a featured pick and filters",
      },
      {
        src: "/work/daneshbonyan/registration.webp",
        alt: "Registration and evaluation hub with a slider, evaluation guides, and a downloadable handbook",
        width: 2400,
        height: 1500,
        caption: "Registration and evaluation, step by step",
      },
      {
        src: "/work/daneshbonyan/magazine.webp",
        alt: "Daneshbonyan magazine with a featured story and rows of news cards",
        width: 2400,
        height: 1500,
        caption: "The magazine: news, events, videos, and podcasts",
      },
    ],
    mobileScreens: [
      {
        src: "/work/daneshbonyan/mobile-home.webp",
        alt: "Mobile homepage with the hero illustration, search, and the first stage card",
        width: 1170,
        height: 2532,
        caption: "Homepage",
      },
      {
        src: "/work/daneshbonyan/mobile-menu.webp",
        alt: "Open mobile menu with the portal's main sections",
        width: 1170,
        height: 2532,
        caption: "Menu",
      },
      {
        src: "/work/daneshbonyan/mobile-dashboard.webp",
        alt: "Mobile data dashboard with the national company total and counts by type",
        width: 1170,
        height: 2532,
        caption: "Data dashboard",
      },
      {
        src: "/work/daneshbonyan/mobile-events.webp",
        alt: "Mobile events page with a featured event photo, its date, price, and a register button",
        width: 1170,
        height: 2532,
        caption: "Events",
      },
    ],
    fullHomepage: {
      src: "/work/daneshbonyan/home-full.webp",
      alt: "Complete Daneshbonyan homepage from the hero and search through the four stages, featured event, news, figures, and footer",
      width: 1440,
      height: 3334,
    },
    homepageSections: [
      {
        title: "Ask or search",
        description: "An illustrated hero with one search field, so a visitor can type a question before learning the structure of the site.",
      },
      {
        title: "Four stages",
        description:
          "Getting started, capacity building, support, and market: four cards that send a company to the pages for where it is now.",
      },
      {
        title: "What's next",
        description:
          "The next big event with a live countdown beside the latest technology need from industry, then the newest programme news.",
      },
      {
        title: "The programme in numbers",
        description: "A short introduction to the evaluation working group beside counters for approved companies by type.",
      },
    ],
    decisions: [
      {
        title: "Directories you can filter",
        description:
          "Approved companies are a searchable table with filters for name, type, field, and province, and charts below it show how the companies split by type and technology field. Evaluators, products, and technology needs follow the same pattern.",
        image: {
          src: "/work/daneshbonyan/company-directory.webp",
          alt: "Approved companies directory with a filter bar above a right-to-left table of companies",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "National figures on one page",
        description:
          "The data dashboard gathers the programme's numbers: approved companies by type and technology field, the same figures for each province, and the support granted. Each figure is large, with a dotted breakdown under it.",
        image: {
          src: "/work/daneshbonyan/dashboard.webp",
          alt: "Data dashboard with large company totals and breakdowns by type and technology field",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "From event to ticket on one page",
        description:
          "An event page keeps the date, price, discount code, and register button in a sticky sidebar, while the visitor reads the introduction, speakers, the day-by-day schedule, and the questions below.",
        image: {
          src: "/work/daneshbonyan/event-detail.webp",
          alt: "Event detail page with the event photo, details, and a registration panel with a discount code field",
          width: 2400,
          height: 1500,
        },
      },
    ],
    outcome:
      "The portal has 26 responsive, right-to-left page types, from the homepage and programme information to registration and evaluation, four directories, events, the magazine, news, the data dashboard, and contact. The portal is live at daneshbonyan.isti.ir and can be opened from inside Iran.",
    implementation: [
      {
        technology: "Next.js · TypeScript",
        purpose: "The Persian portal shares right-to-left layouts across programme pages, directories, events, and the data dashboard.",
      },
      {
        technology: "React · Tailwind CSS",
        purpose: "Responsive layouts and shared components for accordions, tabs, dialogs, and navigation, including the mega menu and mobile menu.",
      },
      {
        technology: "Sortable tables",
        purpose: "Sortable, searchable tables for the directories, with searchable drop-down filters.",
      },
      {
        technology: "Charts",
        purpose: "Pie and bar charts of approved companies by type and technology field.",
      },
      {
        technology: "Carousels and countdowns",
        purpose: "Carousels, scroll-in animations, animated counters, and live countdowns for upcoming events.",
      },
      {
        technology: "Back end and admin panel",
        purpose: "The back end supports programme content, directory data, and event registration, with an admin panel for staff.",
      },
    ],
  },
  eitaa: {
    title: "Eitaa",
    summary:
      "A help centre and support desk for Eitaa, an Iranian messaging app: self-service answers and tickets for users, and an inbox, ticket view, and moderation tools for the support team.",
    statement: "One place where a user asks for help, and one desk where the team answers, resolves, and moderates.",
    client: "Eitaa",
    year: "2022",
    location: "Iran",
    industry: "Messaging app",
    services: ["Web design", "Development", "Back end and staff panel", "Launch and support", "Support dashboard", "Responsive help pages"],
    languages: ["Persian"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    domain: "eitaa.com",
    launchNote: "Internal tool · not public",
    brief:
      "Eitaa's users come to support with the same few problems: a login code that never arrives, a blocked channel, an ad they want to run, a payment that failed, or an account they want to report. The app needed a help centre that answers the common questions before a ticket is opened, a simple way to open and follow a ticket, and a desk where support agents can work through the queue and act on accounts and channels without leaving the ticket.",
    approach:
      "The public side starts with one search field and four topics: advertising, services, support, and reporting. Anything the answers do not solve becomes a ticket after a phone-number sign-in, and the user follows it as a conversation. The agent side is a three-column desk: the ticket's details and tags, the conversation, and the user's profile side by side. From the profile, an agent can open the user's channels and apply warnings, blocks, and account restrictions in dialogs that keep the ticket in view.",
    identity:
      "Eitaa's orange leads the calls to action, active menu items, and alerts, and a deep teal carries headings and confirmations. Everything else is quiet: white cards on a light grey ground, slate labels, and a single Persian typeface, Yekan Bakh, with Persian numerals throughout.",
    palette: [
      { name: "Eitaa orange", hex: "#FF8100" },
      { name: "Apricot", hex: "#FFAC58" },
      { name: "Teal", hex: "#0A9B94" },
      { name: "Charcoal", hex: "#30373D" },
      { name: "Slate", hex: "#6B7885" },
      { name: "Mist", hex: "#DBE8F2" },
    ],
    typography: [
      {
        family: "Yekan Bakh",
        role: "Persian interface with Persian numerals",
        sample: "پشتیبانی ایتا پاسخگوی شماست",
      },
    ],
    stats: [
      { value: 38, label: "Screens and states" },
      { value: 2, label: "Sides: users and agents" },
      { value: 17, label: "Dialog states" },
      { value: 6, label: "Ticket topics" },
    ],
    reel: {
      mp4: "/work/eitaa/eitaa-reel.mp4",
      webm: "/work/eitaa/eitaa-reel.webm",
      poster: "/work/eitaa/eitaa-reel-poster.webp",
      width: 1920,
      height: 1200,
      caption: "From the help centre and a user's ticket to the agent dashboard, the inbox, and a moderation dialog.",
    },
    photos: [],
    screens: [
      {
        src: "/work/eitaa/help-search.webp",
        alt: "Help centre search results with the first answer expanded",
        width: 2400,
        height: 1500,
        caption: "Search answers before opening a ticket",
      },
      {
        src: "/work/eitaa/sign-in.webp",
        alt: "Sign-in screen asking for a phone number",
        width: 2400,
        height: 1500,
        caption: "Sign in with a phone number",
      },
      {
        src: "/work/eitaa/my-tickets.webp",
        alt: "A user's ticket list with ticket numbers, dates, topics, and statuses",
        width: 2400,
        height: 1500,
        caption: "A user's tickets and their status",
      },
      {
        src: "/work/eitaa/ticket-conversation.webp",
        alt: "A ticket conversation between a user and a support agent with an attached file",
        width: 2400,
        height: 1500,
        caption: "The ticket as a conversation",
      },
    ],
    mobileScreens: [
      {
        src: "/work/eitaa/mobile-help.webp",
        alt: "Mobile help centre with search and stacked topic cards",
        width: 1170,
        height: 2532,
        caption: "Help centre",
      },
      {
        src: "/work/eitaa/mobile-menu.webp",
        alt: "Open mobile menu of the help centre",
        width: 1170,
        height: 2532,
        caption: "Menu",
      },
      {
        src: "/work/eitaa/mobile-sign-in.webp",
        alt: "Mobile sign-in with a phone number field",
        width: 1170,
        height: 2532,
        caption: "Sign in",
      },
      {
        src: "/work/eitaa/mobile-tickets.webp",
        alt: "Mobile ticket list with statuses",
        width: 1170,
        height: 2532,
        caption: "Tickets",
      },
    ],
    fullHomepage: {
      src: "/work/eitaa/help-full.webp",
      alt: "Complete Eitaa help centre home from the search field through the four topics to the support call to action",
      width: 1440,
      height: 914,
    },
    homepageSections: [
      {
        title: "Ask first",
        description: "A single search field at the top, so a user can type the problem in their own words before choosing a category.",
      },
      {
        title: "Four topics",
        description: "Advertising, services, support, and reporting, each with the three questions people ask most.",
      },
      {
        title: "Then a person",
        description: "If the answers are not enough, one button opens a ticket, next to a running count of questions answered so far.",
      },
    ],
    decisions: [
      {
        title: "An inbox that filters itself",
        description:
          "Agents sort the queue by date or activity and filter by topic, status, and their own replies. Active filters stay on screen as chips, and each row shows the last person who replied and the next action: reply, close, or reopen.",
        image: {
          src: "/work/eitaa/ticket-inbox.webp",
          alt: "Agent ticket inbox with filter chips and rows of tickets with responders, statuses, and actions",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "The ticket and the user side by side",
        description:
          "The ticket view has three columns: the ticket's number, topic, status, and tags; the conversation with files; and the user's profile and sessions. The agent never has to look the user up somewhere else.",
        image: {
          src: "/work/eitaa/agent-ticket-detail.webp",
          alt: "Agent ticket view with ticket details, the conversation, and the user's profile in three columns",
          width: 2400,
          height: 1500,
        },
      },
      {
        title: "Moderation in one dialog",
        description:
          "Restrictions are a checklist, from blocking messages to non-contacts to removing an account, with a duration, a message to the user, and an optional SMS. The same pattern covers warnings, channel blocks, and removals.",
        image: {
          src: "/work/eitaa/account-restriction.webp",
          alt: "Account restriction dialog with a checklist of restrictions, a duration field, and a message to the user",
          width: 2400,
          height: 1500,
        },
      },
    ],
    backOffice: {
      statement: "Behind the help centre, a desk for the support team.",
      description:
        "Each agent starts from a dashboard with their own figures and a daily ticket chart, then opens a user's profile to see their channels, past blocks, warnings, and restrictions, and acts on a channel from its own details.",
      note: "The support desk is in Persian. All names, tickets, and channels shown are sample data.",
      screens: [
        {
          src: "/work/eitaa/dashboard.webp",
          alt: "Agent dashboard with a greeting, three counters, and a daily ticket chart",
          width: 2400,
          height: 1500,
          caption: "The agent's dashboard",
        },
        {
          src: "/work/eitaa/user-profile.webp",
          alt: "User profile with account details, tags, active channels, removed channels, warnings, and restrictions",
          width: 2400,
          height: 1500,
          caption: "A user's profile and channels",
        },
        {
          src: "/work/eitaa/channel-details.webp",
          alt: "Channel details dialog with moderation options",
          width: 2400,
          height: 1500,
          caption: "Channel details and actions",
        },
      ],
    },
    outcome:
      "The right-to-left app covers 38 screens and states across the public help centre, sign-in, user tickets, and the internal support desk. Agents have a dashboard, inbox, ticket view, user profiles, and moderation tools. It was built for Eitaa's internal support team and is not public.",
    implementation: [
      {
        technology: "Next.js · TypeScript",
        purpose: "One app brings together the help centre, phone sign-in, user tickets, and the staff support desk.",
      },
      {
        technology: "React · Tailwind CSS",
        purpose: "Shared right-to-left components use Persian numerals and cover dialogs, filters, tags, the mobile menu, and the three-column ticket view.",
      },
      {
        technology: "Charts",
        purpose: "The agent dashboard shows daily ticket activity with a right-to-left tooltip.",
      },
      {
        technology: "Ticket view",
        purpose: "Independently scrolling panels keep the ticket details, conversation, and user profile side by side, with shared icons across the interface.",
      },
      {
        technology: "Back end and staff panel",
        purpose: "The back end supports phone sign-in, ticket replies and attachments, and staff actions on accounts and channels.",
      },
    ],
  },
}
