import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/site";

export function ProjectRow({
  project,
  index,
  detailed = false,
}: {
  project: Project;
  index: number;
  detailed?: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");

  if (detailed) {
    return (
      <article className="grid gap-6 border-t py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">
            <span className="text-accent">No. {number}</span>
            {project.label && <> — {project.label}</>}
          </p>
          <h2 className="headline mt-4 text-4xl sm:text-5xl">{project.title}</h2>
          <p className="mt-5 font-display text-2xl italic leading-snug text-muted-foreground">
            {project.summary}
          </p>
          <p className="eyebrow mt-6">{project.stack.join(" / ")}</p>
        </div>
        <ol className="md:col-span-6 md:col-start-7">
          {project.details.map((d, i) => (
            <li key={d} className="grid grid-cols-[2.5rem_1fr] border-b py-4 first:pt-0 last:border-b-0">
              <span className="eyebrow pt-1">{String(i + 1).padStart(2, "0")}</span>
              <span>{d}</span>
            </li>
          ))}
        </ol>
      </article>
    );
  }

  return (
    <Link
      to="/projects"
      className="group grid gap-x-6 gap-y-2 border-t py-8 md:grid-cols-12 md:items-baseline"
    >
      <p className="eyebrow text-accent md:col-span-1">{number}</p>
      <div className="md:col-span-7">
        <h3 className="headline text-3xl transition-colors group-hover:text-accent sm:text-4xl">
          {project.title}
          <span className="ml-3 inline-block text-2xl text-muted-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">
            →
          </span>
        </h3>
        <p className="mt-3 max-w-xl text-muted-foreground">{project.summary}</p>
      </div>
      <p className="eyebrow md:col-span-4 md:text-right">
        {project.label && <span className="text-foreground">{project.label} — </span>}
        {project.stack.join(" / ")}
      </p>
    </Link>
  );
}