import type { ReactNode } from "react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#konten" className="fixed left-4 top-2 z-50 -translate-y-20 rounded-control bg-primary px-4 py-2 font-medium text-white focus:translate-y-0">Langsung ke konten</a>
      <PublicHeader />
      <main id="konten" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <PublicFooter />
    </div>
  );
}
