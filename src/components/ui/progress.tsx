import { cn } from "@/lib/cn";

const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

export function ProgressBar({ label, value, showLabel = true, className }: { label: string; value: number; showLabel?: boolean; className?: string }) {
  const percent = clamp(value);
  return (
    <div className={cn("grid gap-1.5", className)}>
      {showLabel && (
        <div aria-hidden className="flex justify-between gap-3 text-label">
          <span className="text-fg-secondary">{label}</span>
          <span className="font-medium tabular-nums">{percent}%</span>
        </div>
      )}
      <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-brand transition-[width] duration-200" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function ProgressRing({ label, value, size = 72 }: { label: string; value: number; size?: number }) {
  const percent = clamp(value);
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg aria-hidden width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-line" />
        {percent > 0 && (
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={length} strokeDashoffset={length * (1 - percent / 100)} className="stroke-brand transition-[stroke-dashoffset] duration-200" />
        )}
      </svg>
      <span aria-hidden className="absolute text-label font-semibold tabular-nums">{percent}%</span>
    </div>
  );
}
