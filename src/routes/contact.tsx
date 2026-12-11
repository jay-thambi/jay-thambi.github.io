import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { CopyEmail } from "@/components/CopyEmail";

const description = `Contact ${site.name} about software engineering roles, by email, LinkedIn or GitHub.`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${site.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Contact — ${site.name}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: "linkedin.com/in/sanjaythambithurai", href: site.linkedin },
    { label: "GitHub", value: site.github.replace("https://", ""), href: site.github },
  ];
  return (
    <div className="page-shell animate-rise pt-16">
      <p className="eyebrow">
        <span className="text-accent">03</span> — Contact
      </p>
      <h1 className="headline mt-5 text-6xl sm:text-8xl">
        Let's <em className="text-accent">talk.</em>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        I'm open to software engineering roles. If you're hiring, or just want to
        chat about a project, I'd love to hear from you.
      </p>
      <dl className="mt-14">
        {links.map((link) => (
          <div key={link.label} className="grid gap-1 border-t py-6 md:grid-cols-[1fr_2fr]">
            <dt className="eyebrow pt-1">{link.label}</dt>
            <dd>
              <a
                className="link-quiet font-display text-2xl sm:text-3xl"
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
              >
                {link.value}
              </a>
              {link.label === "Email" && <CopyEmail email={site.email} />}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}