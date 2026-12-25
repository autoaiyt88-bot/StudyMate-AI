"use client";

import type { ReactNode } from "react";
import { Tooltip as Radix } from "radix-ui";

/** Keterangan tambahan saja. Informasi penting harus tetap terlihat, karena tooltip tidak muncul di layar sentuh. */
export function Tooltip({ content, side = "top", children }: { content: string; side?: "top" | "right" | "bottom" | "left"; children: ReactNode }) {
  return (
    <Radix.Root>
      <Radix.Trigger asChild>{children}</Radix.Trigger>
      <Radix.Portal>
        <Radix.Content side={side} sideOffset={6} collisionPadding={12} className="z-50 max-w-64 rounded-control border border-line bg-elevated px-3 py-1.5 text-label shadow-raised animate-fade-in">
          {content}
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}
