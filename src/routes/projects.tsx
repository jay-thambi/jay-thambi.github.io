import { createFileRoute } from "@tanstack/react-router";
import { projects, site } from "@/lib/site";
import { ProjectRow } from "@/components/ProjectRow";

const description = `Software projects by ${site.name}: what each one does and how it was built.`;

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: `Projects — ${site.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Projects — ${site.name}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="page-shell animate-rise pt-16">
      <p className="eyebrow">
        <span className="text-accent">01</span> — Projects
      </p>
      <h1 className="headline mt-5 text-6xl sm:text-8xl">
        Things I've <em className="text-accent">built.</em>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        Full-stack, mobile and AI-powered work from my degree. More on{" "}
        <a className="link-quiet" href={site.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>
      <div className="mt-14">
        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} detailed />
        ))}
      </div>
    </div>
  );
}
