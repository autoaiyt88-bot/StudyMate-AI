"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type SegmentedControlProps<T extends string> = { label: string; options: { value: T; label: string }[]; value: T; onChange: (value: T) => void; className?: string };

/** Radio asli di balik tampilan tab, jadi tombol panah keyboard langsung berfungsi. */
export function SegmentedControl<T extends string>({ label, options, value, onChange, className }: SegmentedControlProps<T>) {
  const name = useId();
  return (
    <fieldset className={cn("flex rounded-control border border-line bg-canvas p-1", className)}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className={cn(
          "flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-[6px] px-3 text-body font-medium text-fg-secondary transition duration-150 hover:text-fg",
          "has-checked:bg-brand-soft has-checked:text-brand has-focus-visible:outline-2 has-focus-visible:outline-brand",
        )}>
          <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} className="sr-only" />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export function Checkbox({ children, error, ...props }: Omit<ComponentProps<"input">, "type" | "children"> & { children: ReactNode; error?: string }) {
  const id = useId();
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 text-body">
        <input type="checkbox" aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} className="mt-0.5 size-5 shrink-0 accent-primary" {...props} />
        <span>{children}</span>
      </label>
      {error && <p id={id} className="text-label text-error">{error}</p>}
    </div>
  );
}

export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="note" className="rounded-card border border-control bg-card p-4 text-body">
      <p className="font-semibold">{title}</p>
      <div className="mt-0.5 text-fg-secondary">{children}</div>
    </div>
  );
}
