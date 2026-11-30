import { cn } from "@/lib/cn";

interface MetricCardProps {
  label: string;
  value: string;
  sparklinePoints?: string;
  className?: string;
}

export function MetricCard({ label, value, sparklinePoints, className }: MetricCardProps) {
  return (
    <div className={cn("accent-rim relative h-28 w-[200px] overflow-hidden rounded-card border border-border bg-surface/90 p-4 shadow-card", className)}>
      <span className="type-label block text-[11px] text-muted">{label}</span>
      <span className="type-metric mt-2 block whitespace-nowrap text-[36px] text-foreground">
        {value}
      </span>
      {sparklinePoints ? (
        <svg className="absolute inset-x-4 bottom-3 h-6 w-[168px]" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={sparklinePoints} fill="none" stroke="var(--color-accent)" strokeWidth="1" pathLength={1} strokeDasharray={1} />
        </svg>
      ) : null}
    </div>
  );
}
