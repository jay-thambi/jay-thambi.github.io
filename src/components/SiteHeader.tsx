import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

const nav = [
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="print:hidden">
      <div className="page-shell">
        <div className="eyebrow flex items-center justify-between border-b py-3">
          <ThemeToggle />
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse-dot" />
            Open to software engineering roles
          </span>
        </div>
        <div className="flex flex-col gap-4 border-b border-foreground py-6 sm:flex-row sm:items-end sm:justify-between">
          <Link to="/" className="headline text-4xl sm:text-5xl">
            {site.name}
          </Link>
          <nav className="flex gap-7">
            {nav.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                <span className="text-accent">0{i + 1}</span> {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}