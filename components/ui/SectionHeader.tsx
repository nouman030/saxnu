import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-3">
        <span className="type-label text-accent">{index} / {label}</span>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        <span className="type-label text-muted" aria-hidden="true">SAXNU / SYSTEMS</span>
      </div>
      <h2 className="heading-display mt-5 text-4xl leading-none text-foreground md:text-6xl">
        {title}
      </h2>
      <p className="body-copy mt-4 max-w-[60ch] text-lg leading-7 text-muted">
        {description}
      </p>
    </div>
  );
}
