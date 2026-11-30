import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "surface" | "glass";

interface CardProps {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
}

export function Card({ variant = "surface", className, children }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card p-6",
        variant === "surface" &&
          "border border-border bg-surface shadow-card",
        variant === "glass" && "glass",
        className,
      )}
    >
      {children}
    </div>
  );
}
