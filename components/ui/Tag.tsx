import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TagProps {
  className?: string;
  children: ReactNode;
}

export function Tag({ className, children }: TagProps) {
  return (
    <span
      className={cn(
        "type-label inline-flex h-6 items-center rounded-pill border border-border px-2.5 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
