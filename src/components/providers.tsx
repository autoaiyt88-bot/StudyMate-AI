"use client";

import type { ReactNode } from "react";
import { Tooltip } from "radix-ui";
import { ToastProvider } from "./ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Tooltip.Provider delayDuration={300}>
      <ToastProvider>{children}</ToastProvider>
    </Tooltip.Provider>
  );
}
