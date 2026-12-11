import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { education, experience, projects, site, skills } from "@/lib/site";

const description = `Resume of ${site.name}, ${site.role}: education, experience, skills and projects.`;

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: `Resume — ${site.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Resume — ${site.name}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t py-8 md:grid-cols-[1fr_2fr]">
      <h2 className="eyebrow pt-1">{title}</h2>
      <div className="space-y-7">{children}</div>
    </section>
  );
}

function Entry(props: { heading: string; sub: string; period: string; notes: string[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-display text-2xl">{props.heading}</h3>
        <p className="eyebrow">{props.period}</p>
      </div>
      <p className="text-muted-foreground">{props.sub}</p>
      {props.notes.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-border">
          {props.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ResumePage() {
  return (
    <div className="page-shell animate-rise pt-16 print:pt-0">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div>
          <p className="eyebrow print:hidden">
            <span className="text-accent">02</span> — Resume
          </p>
          <h1 className="headline mt-5 text-6xl sm:text-8xl print:text-5xl">{site.name}</h1>
          <p className="mt-3 text-muted-foreground">
            {site.role} · {site.location} · {site.email}
          </p>
        </div>
        <a
          href="/Sanjay-Thambithurai-Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent print:hidden"
        >
          Download PDF
        </a>
      </div>

      <Section title="Education">
        {education.map((e) => (
          <Entry
            key={e.school}
            heading={e.school}
            sub={`${e.degree} · ${e.place}`}
            period={e.period}
            notes={[]}
          />
        ))}
      </Section>

      <Section title="Experience">
        {experience.map((e) => (
          <Entry key={e.title} heading={e.title} sub={e.company} period={e.period} notes={e.notes} />
        ))}
      </Section>

      <Section title="Projects">
        {projects.map((p) => (
          <Entry
            key={p.slug}
            heading={p.title}
            sub={p.stack.join(" · ")}
            period={p.label ?? ""}
            notes={p.details}
          />
        ))}
      </Section>

      <Section title="Skills">
        <dl className="space-y-2">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-x-4 sm:grid-cols-[7rem_1fr]">
              <dt className="text-muted-foreground">{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
