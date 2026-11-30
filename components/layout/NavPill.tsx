import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Lineup", href: "#lineup" },
  { label: "Performance", href: "#performance" },
  { label: "Design", href: "#design" },
  { label: "Specs", href: "#specs" },
] as const;

export function NavPill() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="glass flex h-14 items-center gap-1 rounded-pill py-1.5 pl-5 pr-1.5 shadow-card"
      >
        <a href="#top" className="wordmark mr-2 text-sm text-foreground">
          SAXNU
        </a>
        <div className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-pill px-3 py-2 text-sm font-medium text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <Button href="#lineup" size="sm">
          Explore
        </Button>
      </nav>
    </header>
  );
}
