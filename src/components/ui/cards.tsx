import type { ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatRupiah } from "@/lib/format";

type DashboardCardProps = { title: string; icon?: LucideIcon; action?: ReactNode; children: ReactNode; className?: string };

export function DashboardCard({ title, icon: Icon, action, children, className }: DashboardCardProps) {
  return (
    <section className={cn("rounded-card border border-line bg-card p-5", className)}>
      <div className="mb-3 flex min-h-6 items-center gap-2">
        {Icon && <Icon aria-hidden className="size-4 text-brand" />}
        <h3 className="text-cardtitle font-semibold">{title}</h3>
        {action && <div className="ml-auto">{action}</div>}
      </div>
      {children}
    </section>
  );
}

/** `value` null berarti datanya memang belum ada, dan itu yang ditampilkan. */
export function Stat({ label, value, hint }: { label: string; value: string | null; hint?: string }) {
  return (
    <div>
      <p className="text-label text-fg-secondary">{label}</p>
      {value === null
        ? <p className="mt-1 text-body text-fg-muted">Belum ada data</p>
        : <p className="mt-0.5 font-heading text-section font-bold tabular-nums">{value}</p>}
      {hint && <p className="text-label text-fg-muted">{hint}</p>}
    </div>
  );
}

type PricingCardProps = { name: string; priceIdr: number; summary: string; benefits: string[]; finePrint?: string; badge?: string; current?: boolean; action?: ReactNode };

export function PricingCard({ name, priceIdr, summary, benefits, finePrint, badge, current, action }: PricingCardProps) {
  return (
    <section className={cn("flex flex-col rounded-card border bg-card p-6", badge ? "border-brand" : "border-line")}>
      <div className="flex min-h-7 items-center justify-between gap-2">
        <h3 className="text-cardtitle font-semibold">{name}</h3>
        {badge && <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-label font-medium text-brand">{badge}</span>}
      </div>
      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-heading text-title font-bold">{formatRupiah(priceIdr)}</span>
        {priceIdr > 0 && <span className="text-label text-fg-secondary">/bulan</span>}
      </p>
      <p className="mt-1 text-body text-fg-secondary">{summary}</p>
      <ul className="mt-5 grid gap-2.5 text-body">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex gap-2.5"><Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />{benefit}</li>
        ))}
      </ul>
      {finePrint && <p className="mt-4 text-label text-fg-muted">{finePrint}</p>}
      <div className="mt-auto grid pt-6">
        {current ? <p className="grid min-h-11 place-items-center text-body font-medium text-fg-secondary">Paket kamu saat ini</p> : action}
      </div>
    </section>
  );
}
