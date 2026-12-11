import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 print:hidden">
      <div className="page-shell">
        <div className="eyebrow flex flex-col gap-3 border-t border-foreground py-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} — {site.location}
          </p>
          <div className="flex gap-6">
            <a className="hover:text-accent" href={site.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="hover:text-accent" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="hover:text-accent" href={`mailto:${site.email}`}>
              Email ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
