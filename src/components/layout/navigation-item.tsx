"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { Tooltip } from "../ui/tooltip";

type NavigationItemProps = { href: string; label: string; icon: LucideIcon; active: boolean; variant?: "full" | "rail" | "bottom"; onNavigate?: () => void };

export function NavigationItem({ href, label, icon: Icon, active, variant = "full", onNavigate }: NavigationItemProps) {
  const link = (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      aria-label={variant === "rail" ? label : undefined}
      className={cn(
        "relative flex items-center rounded-control font-medium text-fg-secondary transition duration-150 hover:bg-hover hover:text-fg",
        variant === "full" && "min-h-11 gap-3 px-3 text-body",
        variant === "rail" && "size-11 justify-center",
        variant === "bottom" && "min-h-14 flex-col justify-center gap-0.5 text-xs hover:bg-transparent",
        active && "text-brand hover:text-brand",
        active && variant !== "bottom" && "bg-brand-soft hover:bg-brand-soft",
      )}
    >
      <Icon aria-hidden className="size-5" />
      {variant !== "rail" && label}
    </Link>
  );
  return variant === "rail" ? <Tooltip content={label} side="right">{link}</Tooltip> : link;
}
