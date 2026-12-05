import { Container } from "@/components/container"
import { Reveal } from "@/components/home/reveal"
import { site } from "@/content/site"

export function SelectedWork() {
  return (
    <section
      id={site.work.id}
      aria-labelledby="work-title"
      className="scroll-mt-28 border-t border-black/10 bg-[#f7f4ed]"
    >
      <Container className="py-20 md:py-28">
        <Reveal>
          <p className="text-sm font-medium tracking-[0.16em] text-[#0e8f62] uppercase">
            {site.work.eyebrow}
          </p>
          <h2
            id="work-title"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl"
          >
            {site.work.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#4d4d4d]">
            {site.work.lede}
          </p>
        </Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-12 md:gap-10">
          {site.work.projects.map((project) => (
            <article key={project.number} className={`group md:col-span-6 ${project.number === "01" || project.number === "04" ? "md:col-span-7" : ""}`}>
              <div className="overflow-hidden rounded-[1.35rem] border border-black/10 bg-[#101418] shadow-[0_15px_40px_rgba(20,25,20,0.08)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                    project.layout === "wide"
                      ? "aspect-[16/10] object-cover object-top"
                      : "aspect-[4/5] object-cover object-center"
                  }`}
                />
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium tracking-[0.12em] text-[#7b817a] uppercase">
                  {project.number}
                  <span className="text-[#1a1a1a]"> · {project.businessType}</span>
                </p>
                <h3 className="mt-2 font-serif text-3xl tracking-tight transition-colors duration-300 group-hover:text-[#0e8f62]">
                  {project.title}
                </h3>
                <p className="mt-2 text-[#4d4d4d]">{project.outcome}</p>
                <p className="mt-2 text-sm text-[#8a8a8a]">{project.service}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
