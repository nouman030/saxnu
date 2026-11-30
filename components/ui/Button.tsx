import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "sm";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders an anchor when set and not disabled. A disabled button never renders an anchor. */
  href?: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-foreground motion-safe:hover:bg-accent/90 motion-safe:hover:-translate-y-px motion-safe:active:scale-[0.98]",
  ghost:
    "border border-border-strong text-foreground motion-safe:hover:bg-surface",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-13 px-6 text-[15px]",
  sm: "h-10 px-5 text-[15px]",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  disabled = false,
  className,
  children,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-pill font-sans font-semibold transition-[background-color,color,transform,border-color] duration-300 ease-(--ease-saxnu)",
    variantClasses[variant],
    sizeClasses[size],
    disabled && "pointer-events-none opacity-40",
    className,
  );

  if (href && !disabled) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
