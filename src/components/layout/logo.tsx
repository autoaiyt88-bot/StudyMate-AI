import { cn } from "@/lib/cn";

/** Tanda: buku terbuka yang sekaligus membentuk panah ke atas. */
export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-heading text-cardtitle font-bold", className)}>
      <svg aria-hidden viewBox="0 0 32 32" className="size-8 shrink-0">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path d="M16 12.5 7.5 8.5v11L16 23.5l8.5-4v-11z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M16 12.5v11" stroke="#fff" strokeWidth="2.2" />
      </svg>
      <span className={compact ? "sr-only" : undefined}>StudyMate AI</span>
    </span>
  );
}
