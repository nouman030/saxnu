import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-border bg-background">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex items-center gap-6">
            <a href="#lineup" className="type-label text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground">
              Lineup
            </a>
            <a href="#specs" className="type-label text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground">
              Specs
            </a>
            <span className="type-label cursor-not-allowed text-muted/40">Contact</span>
          </nav>
          <p className="type-label text-muted">© 2026 SAXNU</p>
        </div>
        <p className="mt-8 text-sm text-muted">Concept project. Specs and prices are illustrative.</p>
      </Container>
    </footer>
  );
}
