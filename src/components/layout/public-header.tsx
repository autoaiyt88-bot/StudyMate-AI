"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as MenuIcon, SunMoon } from "lucide-react";
import { cn } from "@/lib/cn";
import { setTheme, type Theme } from "@/lib/theme";
import { IconButton, PrimaryButton, SecondaryButton } from "../ui/button";
import { Drawer } from "../ui/dialog";
import { Menu, MenuRadioGroup } from "../ui/dropdown";
import { Logo } from "./logo";
import { themeOptions, useTheme } from "./theme-options";

const links = [["/fitur", "Fitur"], ["/harga", "Harga"], ["/tentang", "Tentang"], ["/faq", "FAQ"]] as const;

export function ThemeMenu() {
  const theme = useTheme();
  return (
    <Menu trigger={<IconButton icon={SunMoon} label="Ganti tema" />}>
      <MenuRadioGroup label="Tema" value={theme} onChange={(value) => setTheme(value as Theme)} options={themeOptions} />
    </Menu>
  );
}

export function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 md:h-[72px] md:px-6">
        <Link href="/" className="mr-auto flex min-h-11 items-center lg:mr-8"><Logo /></Link>
        <nav aria-label="Menu utama" className="mr-auto hidden gap-1 lg:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={cn("flex min-h-11 items-center rounded-control px-3 font-medium text-fg-secondary transition duration-150 hover:text-fg", pathname === href && "text-brand hover:text-brand")}>{label}</Link>
          ))}
        </nav>
        <ThemeMenu />
        <Link href="/masuk" className="hidden min-h-11 items-center rounded-control px-3 font-medium transition duration-150 hover:bg-hover lg:flex">Masuk</Link>
        <PrimaryButton asChild className="hidden sm:inline-flex"><Link href="/daftar">Mulai gratis</Link></PrimaryButton>
        <IconButton icon={MenuIcon} label="Buka menu" className="lg:hidden" onClick={() => setOpen(true)} />
      </div>
      <Drawer title="Menu" open={open} onOpenChange={setOpen}>
        <nav aria-label="Menu ponsel" className="grid gap-1">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={cn("flex min-h-11 items-center rounded-control px-3 text-base font-medium hover:bg-hover", pathname === href && "bg-brand-soft text-brand")}>{label}</Link>
          ))}
        </nav>
        <div className="mt-5 grid gap-3 border-t border-line pt-5">
          <PrimaryButton asChild><Link href="/daftar" onClick={close}>Mulai gratis</Link></PrimaryButton>
          <SecondaryButton asChild><Link href="/masuk" onClick={close}>Masuk</Link></SecondaryButton>
        </div>
      </Drawer>
    </header>
  );
}
