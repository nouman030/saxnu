import { cn } from "@/lib/cn";

interface CrosshairProps {
  className?: string;
}

/** Decorative 12px "+" mark placed on grid intersections. Always aria-hidden. */
export function Crosshair({ className }: CrosshairProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn("h-3 w-3 text-muted", className)}
    >
      <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
