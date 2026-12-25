"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Ellipsis, LogOut, Settings } from "lucide-react";
import { Popover } from "radix-ui";
import { setTheme, type Theme } from "@/lib/theme";
import { UserAvatar } from "../ui/avatar";
import { Drawer } from "../ui/dialog";
import { Menu, MenuItem, MenuRadioGroup, MenuSeparator } from "../ui/dropdown";
import { SearchBar } from "../ui/input";
import { EmptyState } from "../ui/states";
import { Logo } from "./logo";
import { navigation, type NavEntry } from "./navigation";
import { NavigationItem } from "./navigation-item";
import { themeOptions, useTheme } from "./theme-options";

export type ShellNotification = { id: string; title: string; body: string; read: boolean };
type AppShellProps = {
  /** Awalan alamat, kosong di aplikasi sebenarnya. */
  basePath?: string;
  user: { name: string; planName: string };
  notifications: ShellNotification[];
  onLogout?: () => void;
  children: ReactNode;
};

const groups: NavEntry["group"][] = ["belajar", "data", "akun"];

export function AppShell({ basePath = "", user, notifications, onLogout, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();
  const [moreOpen, setMoreOpen] = useState(false);
  const href = (slug: string) => `${basePath}/${slug}`;
  const isActive = (slug: string) => pathname === href(slug) || pathname.startsWith(`${href(slug)}/`);
  const search = (query: string) => { if (query) router.push(`${href("pustaka")}?q=${encodeURIComponent(query)}`); };
  const unread = notifications.filter((item) => !item.read).length;
  const secondary = navigation.filter((item) => !item.mobile);

  const sidebar = (variant: "full" | "rail") => groups.map((group, index) => (
    <ul key={group} className={index ? "mt-3 grid gap-1 border-t border-line pt-3" : "grid gap-1"}>
      {navigation.filter((item) => item.group === group).map((item) => (
        <li key={item.slug}><NavigationItem href={href(item.slug)} label={item.label} icon={item.icon} active={isActive(item.slug)} variant={variant} /></li>
      ))}
    </ul>
  ));

  return (
    <div className="min-h-dvh md:pl-[68px] lg:pl-[250px]">
      <a href="#konten" className="fixed left-4 top-2 z-[70] -translate-y-20 rounded-control bg-primary px-4 py-2 font-medium text-white focus:translate-y-0">Langsung ke konten</a>

      <aside className="fixed inset-y-0 left-0 z-30 hidden overflow-y-auto border-r border-line bg-subtle md:block md:w-[68px] lg:w-[250px]">
        <Link href={href("dashboard")} className="flex h-[72px] items-center px-[18px] lg:px-5"><Logo className="max-lg:[&>span]:sr-only" /></Link>
        <nav aria-label="Menu utama" className="px-3 pb-6">
          <div className="lg:hidden">{sidebar("rail")}</div>
          <div className="hidden lg:block">{sidebar("full")}</div>
        </nav>
      </aside>

      <header className="sticky top-0 z-20 flex h-16 items-center gap-1 border-b border-line bg-canvas px-4 md:h-[72px] md:px-6">
        <Link href={href("dashboard")} className="mr-2 md:hidden"><Logo compact /></Link>
        <SearchBar label="Cari di Pustaka" placeholder="Cari di Pustaka" onSearch={search} className="mr-auto max-w-md" />
        <Link href={href("langganan")} className="ml-3 hidden min-h-11 items-center sm:flex">
          <span className="whitespace-nowrap rounded-full border border-control px-3 py-1 text-label font-medium text-fg-secondary">Paket {user.planName}</span>
        </Link>
        <Popover.Root>
          <Popover.Trigger asChild>
            <button type="button" aria-label={unread ? `Notifikasi, ${unread} belum dibaca` : "Notifikasi"} className="relative grid size-11 shrink-0 place-items-center rounded-control text-fg-secondary transition duration-150 hover:bg-hover hover:text-fg">
              <Bell aria-hidden className="size-5" />
              {unread > 0 && <span aria-hidden className="absolute right-2.5 top-2.5 size-2 rounded-full bg-error" />}
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content align="end" sideOffset={6} collisionPadding={12} aria-label="Notifikasi" className="z-50 max-h-96 w-[min(360px,calc(100vw-24px))] overflow-y-auto rounded-card border border-line bg-elevated p-4 shadow-raised animate-rise">
              {notifications.length === 0
                ? <EmptyState headingLevel={2} icon={Bell} title="Belum ada notifikasi" description="Kabar tentang jadwal dan langgananmu akan muncul di sini." />
                : <ul className="grid gap-3">{notifications.map((item) => (
                    <li key={item.id}><p className="font-medium">{item.title}</p><p className="text-label text-fg-secondary">{item.body}</p></li>
                  ))}</ul>}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
        <Menu trigger={<button type="button" aria-label={`Menu akun ${user.name}`} className="grid size-11 shrink-0 place-items-center rounded-full"><UserAvatar name={user.name} /></button>}>
          <MenuItem asChild><Link href={href("pengaturan")}><Settings aria-hidden className="size-4" />Pengaturan</Link></MenuItem>
          <MenuSeparator />
          <MenuRadioGroup label="Tema" value={theme} onChange={(value) => setTheme(value as Theme)} options={themeOptions} />
          {onLogout && <><MenuSeparator /><MenuItem icon={LogOut} onSelect={onLogout}>Keluar</MenuItem></>}
        </Menu>
      </header>

      <main id="konten" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 pb-28 pt-6 outline-none md:px-6 md:pb-12">{children}</main>

      <nav aria-label="Menu bawah" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-subtle pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-5">
          {navigation.filter((item) => item.mobile).map((item) => (
            <li key={item.slug}><NavigationItem variant="bottom" href={href(item.slug)} label={item.shortLabel ?? item.label} icon={item.icon} active={isActive(item.slug)} /></li>
          ))}
          <li>
            <button type="button" aria-haspopup="dialog" onClick={() => setMoreOpen(true)} className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-xs font-medium ${secondary.some((item) => isActive(item.slug)) ? "text-brand" : "text-fg-secondary"}`}>
              <Ellipsis aria-hidden className="size-5" />Lainnya
            </button>
          </li>
        </ul>
      </nav>
      <Drawer side="bottom" title="Menu lainnya" open={moreOpen} onOpenChange={setMoreOpen}>
        <ul className="grid gap-1">
          {secondary.map((item) => (
            <li key={item.slug}><NavigationItem href={href(item.slug)} label={item.label} icon={item.icon} active={isActive(item.slug)} onNavigate={() => setMoreOpen(false)} /></li>
          ))}
        </ul>
      </Drawer>
    </div>
  );
}
