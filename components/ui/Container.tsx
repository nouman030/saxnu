import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

/** Max-width 1200px, padding 24px mobile / 48px desktop (DESIGN.md layout). */
export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-6 md:px-12", className)}>
      {children}
    </div>
  );
}
