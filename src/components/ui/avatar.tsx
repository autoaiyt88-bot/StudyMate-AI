import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";

/** Inisial saja. Foto tidak dikumpulkan, karena banyak pengguna masih di bawah umur. */
export function UserAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <span role="img" aria-label={name} className={cn("inline-grid size-9 shrink-0 select-none place-items-center rounded-full bg-brand-soft text-label font-semibold text-brand", className)}>
      {initials(name)}
    </span>
  );
}
