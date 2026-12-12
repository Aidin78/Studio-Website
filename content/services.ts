/**
 * Service pages (/services/<slug>) and the homepage Services rows.
 * Copy is written for businesses and organizations of every size.
 */

export type Service = {
  /** URL segment: /services/<slug> */
  slug: string
  /** Name on the homepage row and in breadcrumbs. */
  name: string
  /** One sentence on the homepage row. */
  summary: string
  /** Three short chips on the homepage row. */
  points: readonly [string, string, string]
  /** <title> and meta description for the service page. */
  metaTitle: string
  metaDescription: string
  /** Service page hero. */
  eyebrow: string
  headline: string
  lede: string
  /** Who the service is for, and when it fits. */
  fit: { title: string; text: string }
  /** What is included. */
  includes: readonly { title: string; text: string }[]
  /** How the work runs, in order. */
  steps: readonly { title: string; text: string }[]
  /** Slugs of /work/<slug> projects that show this service. */
  relatedWork: readonly string[]
  faqs: readonly { question: string; answer: string }[]
  cta: { title: string; text: string }
}

export const services: readonly Service[] = [
  {
    slug: "website-design-and-development",
    name: "Website design and development",
    summary: "We plan, design, and build a custom website around your organization and its audience.",
    points: ["Planning", "Design", "Build"],
    metaTitle: "Website Design and Development",
    metaDescription: "Get a custom website planned, designed, and built around your organization, from the first page structure to a site your team can update and run.",
    eyebrow: "Design and build",
    headline: "Website design and development for your organization",
    lede: "We plan, design, and build websites around what your organization needs to communicate. Whether you need a new site or a website redesign, we shape it for your audience and your team.",
    fit: { title: "When this fits", text: "This is for organizations that need a new website or have an existing one that no longer reflects their work. We start with your audience, content, and the tasks the site needs to support." },
    includes: [
      { title: "Planning", text: "We map your audiences, priorities, and the pages needed to bring them together." },
      { title: "Content structure", text: "We organize your content so visitors can find the information they need." },
      { title: "Website design", text: "We design pages and interactions around your content and identity." },
      { title: "Development", text: "We build the site to work across phones, tablets, and larger screens." },
      { title: "Content editing", text: "We plan how your team will update the content it needs to manage." },
    ],
    steps: [
      { title: "Understand", text: "We discuss your organization, audience, current site, and goals." },
      { title: "Plan", text: "We agree on the content, page structure, and functions the site needs." },
      { title: "Design", text: "We shape the pages and review them with you." },
      { title: "Build", text: "We develop the approved design and prepare it for launch." },
    ],
    relatedWork: ["krets", "cleanroad", "hammurabi"],
    faqs: [
      { question: "Can you redesign our existing website?", answer: "Yes. We can review your current site and plan a redesign around what needs to change and what should stay." },
      { question: "Can our team edit the website?", answer: "Yes. The editing setup depends on the technology we choose for your site, and we pick one your team can work with. Before handoff, we show your team how to use it." },
      { question: "What do you need from us?", answer: "We need to understand your organization, audience, and goals, along with any existing content and brand materials. We can discuss what is ready and what still needs work." },
      { question: "How long does a project take?", answer: "Most websites take two weeks to a month. The exact schedule depends on the scope, the content, and review rounds, and we agree on it before work begins." },
      { question: "Who owns the website?", answer: "You do. When the project is finished, the website, its code, the content, and the domain all belong to you." },
    ],
    cta: { title: "Discuss your website", text: "Tell us about your organization and the website you need in the contact form." },
  },
  {
    slug: "website-launch",
    name: "Website launch",
    summary: "We prepare the domain, hosting, and technical setup to bring your website live.",
    points: ["Domain", "Hosting", "Go live"],
    metaTitle: "Website Launch and Setup",
    metaDescription: "Prepare your website for launch with domain and hosting setup, SSL, redirects where needed, and checks before your new site goes live to the public.",
    eyebrow: "Launch and setup",
    headline: "Website launch and technical setup",
    lede: "We prepare the technical details that bring your website online. From domain and hosting setup to final checks, we plan the move to a live site with your team.",
    fit: { title: "When this fits", text: "This is for a new website ready to go live or an existing site moving to a new build. It also fits when your team needs help coordinating the domain and hosting." },
    includes: [
      { title: "Domain connection", text: "We connect your domain to the website and review the relevant DNS settings." },
      { title: "Hosting setup", text: "We prepare the hosting environment for the site." },
      { title: "SSL", text: "We set up HTTPS so the site can use a secure connection." },
      { title: "Redirects", text: "When replacing a site, we plan redirects for old addresses that need a new destination." },
      { title: "Analytics", text: "We set up agreed analytics tools so your team can review site activity." },
      { title: "Launch checks", text: "We check key pages, links, and forms before the site goes live." },
    ],
    steps: [
      { title: "Review", text: "We check the site, domain, hosting, and any existing addresses." },
      { title: "Prepare", text: "We configure the agreed settings and plan the move to the live domain." },
      { title: "Check", text: "We review the site and its key functions before launch." },
      { title: "Go live", text: "We connect the site and check it on the live domain." },
    ],
    relatedWork: ["cleanroad"],
    faqs: [
      { question: "Do we own our domain?", answer: "Yes. The domain, the hosting account, and the website are yours, and you keep full access to them after launch." },
      { question: "Can you launch a replacement for our existing site?", answer: "Yes. We review the current domain and relevant page addresses, then plan the transition and redirects." },
      { question: "What access do you need from us?", answer: "We may need access to your domain registrar, hosting, and existing site. We will discuss the accounts needed for your setup." },
      { question: "How long does a launch take?", answer: "The timing depends on the site, access to accounts, and the changes needed. We discuss the launch plan once we have reviewed them." },
      { question: "What happens after launch?", answer: "We check the live site, and the first month of support after launch is free. After that, support continues as a monthly or yearly plan if you want it." },
    ],
    cta: { title: "Plan your launch", text: "Tell us about your website and the setup you need in the contact form." },
  },
  {
    slug: "website-training",
    name: "Website training",
    summary: "We teach your team how to edit content and publish updates on your website.",
    points: ["Editing", "Publishing", "Handoff"],
    metaTitle: "Website Training for Teams",
    metaDescription: "Give your team website training focused on editing content, adding images, and publishing updates, with a handoff suited to the site you use every day.",
    eyebrow: "Team training",
    headline: "Website training for your team",
    lede: "We show your team how to use the tools behind your website. You learn how to edit content and publish updates as part of the handoff.",
    fit: { title: "When this fits", text: "This is for teams preparing to take over a new website or learn the editing tools on an existing one. We focus on the tasks your team needs to do." },
    includes: [
      { title: "Editing tools", text: "We walk through the content editor and the areas your team can manage." },
      { title: "Page content", text: "We show you how to change text and update existing pages." },
      { title: "Images and files", text: "We cover adding and replacing the media used on your site." },
      { title: "Publishing", text: "We explain how to review changes and publish them using your site's tools." },
      { title: "Handoff", text: "We review the accounts and routine tasks your team needs to run the site." },
    ],
    steps: [
      { title: "Identify tasks", text: "We discuss who will use the site and what they need to update." },
      { title: "Walk through", text: "We show your team the relevant editing and publishing tools." },
      { title: "Practice", text: "Your team works through common updates and asks questions." },
      { title: "Hand off", text: "We review access and the next steps for running the site." },
    ],
    relatedWork: ["cleanroad", "hammurabi"],
    faqs: [
      { question: "Can we update the website ourselves?", answer: "Yes. How you edit depends on the technology your site is built with. We set up editing tools that suit it and train your team on the updates you make most often." },
      { question: "Can you train us on an existing site?", answer: "We can review your existing site and its editing tools to see what training would be useful." },
      { question: "Who should take part?", answer: "The people who will edit, review, or publish content should take part. We can discuss the tasks each person needs to learn." },
      { question: "What do you need from us?", answer: "Tell us who will manage the site and which updates they expect to make. For an existing site, we may also need access to its editing tools." },
      { question: "Can we ask for help after the handoff?", answer: "Yes. The first month after launch includes free support for questions, fixes, and updates. After that, you can continue with a monthly or yearly plan." },
    ],
    cta: { title: "Prepare your team", text: "Tell us about your website and what your team needs to learn in the contact form." },
  },
  {
    slug: "website-maintenance-and-support",
    name: "Website maintenance and support",
    summary: "We help with fixes, content updates, and improvements after your website goes live.",
    points: ["Fixes", "Updates", "Improvements"],
    metaTitle: "Website Maintenance and Support",
    metaDescription: "Keep your site useful after launch with website maintenance and support for fixes, content updates, technical changes, and improvements as needs change.",
    eyebrow: "After launch",
    headline: "Website maintenance and support after launch",
    lede: "A website needs attention as content and requirements change. We help with fixes, updates, and improvements after your site is live.",
    fit: { title: "When this fits", text: "This is for teams that need help looking after a live website. It can also fit when an existing site needs a specific fix or update." },
    includes: [
      { title: "Issue fixes", text: "We investigate reported problems and discuss the changes needed to fix them." },
      { title: "Content updates", text: "We help update pages, images, and other site content." },
      { title: "Technical updates", text: "We review and make agreed technical changes to the site." },
      { title: "Site improvements", text: "We improve existing pages and functions as your needs change." },
      { title: "Team questions", text: "We help your team with questions about using and updating the site." },
    ],
    steps: [
      { title: "Review", text: "We look at your site and discuss the help you need." },
      { title: "Agree", text: "We agree on the work and how it will be handled." },
      { title: "Update", text: "We make the agreed changes and check the affected parts of the site." },
      { title: "Follow up", text: "We share what changed and discuss any further work." },
    ],
    relatedWork: ["cleanroad", "hammurabi"],
    faqs: [
      { question: "Can you help with an existing website?", answer: "We can review the site and the issue or update you have in mind. The work depends on how the site is built and what access is available." },
      { question: "Can our team still make its own updates?", answer: "Yes. We can help with changes while your team continues to use the site's editing tools." },
      { question: "What do you need to review a problem?", answer: "A description of the issue and the affected page is a useful start. We may also need access to the site's accounts or code." },
      { question: "How is support arranged?", answer: "Every website we launch includes one month of free support. After that, support is available as a monthly or a yearly plan, and we agree on what the plan covers before it starts." },
      { question: "Can you add to the site after launch?", answer: "We can discuss new pages and improvements as your needs change, then agree on the work involved." },
    ],
    cta: { title: "Tell us what your site needs", text: "Use the contact form to describe your website and the help you are looking for." },
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
