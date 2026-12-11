import { createFileRoute, Link } from "@tanstack/react-router";
import { facts, highlights, projects, site, skills } from "@/lib/site";
import { ProjectRow } from "@/components/ProjectRow";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — Software Engineer` },
      { name: "description", content: site.tagline },
      { property: "og:title", content: `${site.name} — Software Engineer` },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionHead({ number, title, to, linkLabel }: {
  number: string;
  title: string;
  to?: "/projects" | "/resume";
  linkLabel?: string;
}) {
  return (
    <div className="eyebrow flex items-baseline justify-between pb-4">
      <h2>
        <span className="text-accent">{number}</span> — {title}
      </h2>
      {to && (
        <Link to={to} className="hover:text-accent">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

function Index() {
  const featured = projects.filter((p) => p.featured);
  return (
    <div className="page-shell">
      <section className="animate-rise pb-20 pt-14 sm:pt-20">
        <p className="eyebrow">Software Engineer — Class of 2026</p>
        <h1 className="headline mt-6 text-6xl sm:text-8xl lg:text-[8.5rem]">
          Building software for <em className="text-accent">web, mobile</em> &amp; what comes next.
        </h1>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <dl className="md:col-span-4">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-2 border-t py-3 text-sm">
                <dt className="eyebrow pt-0.5">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="md:col-span-7 md:col-start-6">
            <p className="lede">
              A Software Engineering graduate from Concordia
              University, I build full-stack web and mobile apps, backend automation and AI-powered
              features — from a quoting platform shipped to the Play Store to Python tools that
              gave a retail team hundreds of hours back.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <Link
                to="/resume"
                className="rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-accent"
              >
                View resume
              </Link>
              <Link
                to="/contact"
                className="rounded-md border border-foreground px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="grid border-y border-foreground sm:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.figure} className="border-b py-8 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
              <p className="headline text-6xl sm:text-7xl">{h.figure}</p>
              <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">{h.caption}</p>
            </div>
          ))}
        </section>
      </Reveal>

      <section className="pt-20">
        <SectionHead number="01" title="Selected projects" to="/projects" linkLabel="All projects" />
        {featured.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectRow project={project} index={i} />
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="pt-20">
          <SectionHead number="02" title="Toolbox" to="/resume" linkLabel="Full resume" />
          <div className="grid border-t md:grid-cols-3">
            {skills.slice(0, 3).map((s) => (
              <div key={s.group} className="border-b py-6 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <h3 className="font-display text-2xl">{s.group}</h3>
                <p className="eyebrow mt-3 leading-7 normal-case tracking-normal">{s.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="pt-24">
          <p className="eyebrow">
            <span className="text-accent">03</span> — Contact
          </p>
          <Link to="/contact" className="headline group mt-4 block text-6xl sm:text-8xl">
            Let's <em className="text-accent">talk</em>{" "}
            <span className="inline-block transition-transform group-hover:translate-x-3">→</span>
          </Link>
        </section>
      </Reveal>
    </div>
  );
}