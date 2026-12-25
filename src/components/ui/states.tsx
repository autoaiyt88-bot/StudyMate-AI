import type { ReactNode } from "react";
import { CircleAlert, LoaderCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { SecondaryButton } from "./button";

export const SkeletonLoader = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("h-4 rounded-control bg-line animate-shimmer", className)} />
);

export function LoadingState({ label = "Memuat" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-10 text-body text-fg-secondary">
      <LoaderCircle aria-hidden className="size-5 animate-spin text-brand" />
      {label}
    </div>
  );
}

type StateProps = { icon: LucideIcon; title: string; description: string; action?: ReactNode; headingLevel?: 1 | 2 | 3; tone?: "neutral" | "error" };

export function EmptyState({ icon: Icon, title, description, action, headingLevel = 3, tone = "neutral" }: StateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-2 py-8 text-center">
      <Icon aria-hidden strokeWidth={1.5} className={cn("mb-1 size-8", tone === "error" ? "text-error" : "text-brand")} />
      <Heading className="text-cardtitle font-semibold">{title}</Heading>
      <p className="text-pretty text-body text-fg-secondary">{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function ErrorState({ title, description, onRetry, headingLevel }: Pick<StateProps, "title" | "description" | "headingLevel"> & { onRetry?: () => void }) {
  return (
    <div role="alert">
      <EmptyState
        icon={CircleAlert}
        tone="error"
        title={title}
        description={description}
        headingLevel={headingLevel}
        action={onRetry && <SecondaryButton onClick={onRetry}>Coba lagi</SecondaryButton>}
      />
    </div>
  );
}
