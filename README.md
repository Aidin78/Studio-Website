# Studio Website

The public website for an international web design and development studio.

The studio helps businesses design, build, launch, learn, and maintain professional websites. The site will present selected work through visual project stories and provide a clear path for starting a new project.

## Project goals

- Present the studio and its services clearly
- Showcase selected work and detailed project stories
- Explain the collaboration process from discovery to support
- Support future growth of the project archive
- Provide an accessible contact path for international businesses

## Current status

The homepage, work archive, and project overview pages are ready for review.

## Contact form setup

The project form sends submissions through the Resend API. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` plus a verified `CONTACT_FROM_EMAIL` before enabling delivery. `CONTACT_TO_EMAIL` is optional and defaults to the studio address in `content/site.ts`. Without the required Resend settings, the form shows a direct email fallback.

## Documentation

- [Project plan](docs/PROJECT_PLAN.md)
- [Infrastructure and technology stack](docs/INFRASTRUCTURE.md)

## Proposed stack

- Next.js with App Router
- TypeScript
- React
- Tailwind CSS
- Motion for interface animation
- GSAP for selected advanced interactions
- MDX or structured local data for the first content version
- Sanity CMS as a future content layer
- Resend for contact form delivery
- Vercel for deployment

## Planned sections

- Home
- Services
- Work
- Project case studies
- Process
- About the Studio
- Contact

## Repository structure

```text
.
├── docs/
│   ├── INFRASTRUCTURE.md
│   └── PROJECT_PLAN.md
└── README.md
```

## License

License terms will be defined before the production implementation is published.
