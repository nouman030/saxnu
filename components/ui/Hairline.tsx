import { cn } from "@/lib/cn";

interface HairlineProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/** Decorative 1px rule. Always aria-hidden. */
export function Hairline({ orientation = "horizontal", className }: HairlineProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-border",
        orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
        className,
      )}
    />
  );
}
