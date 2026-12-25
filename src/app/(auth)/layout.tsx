import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { ThemeMenu } from "@/components/layout/public-header";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-16">
      <header className="flex h-[72px] items-center justify-between"><Link href="/" className="flex min-h-11 items-center"><Logo /></Link><ThemeMenu /></header>
      <main className="pt-6 md:pt-12">{children}</main>
    </div>
  );
}
