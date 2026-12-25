import { BookOpenCheck, CalendarDays, ChartNoAxesColumn, CreditCard, FileText, House, Layers, LibraryBig, MessageCircle, PencilRuler, Settings, type LucideIcon } from "lucide-react";

export type NavEntry = { slug: string; label: string; shortLabel?: string; icon: LucideIcon; group: "belajar" | "data" | "akun"; mobile?: boolean };

export const navigation: NavEntry[] = [
  { slug: "dashboard", label: "Beranda", icon: House, group: "belajar", mobile: true },
  { slug: "tutor", label: "AI Tutor", shortLabel: "Tutor", icon: MessageCircle, group: "belajar", mobile: true },
  { slug: "pr", label: "Bantuan PR", icon: PencilRuler, group: "belajar" },
  { slug: "pdf", label: "Ringkas PDF", icon: FileText, group: "belajar" },
  { slug: "kuis", label: "Kuis", icon: BookOpenCheck, group: "belajar", mobile: true },
  { slug: "flashcard", label: "Flashcard", icon: Layers, group: "belajar" },
  { slug: "jadwal", label: "Jadwal Belajar", icon: CalendarDays, group: "data" },
  { slug: "pustaka", label: "Pustaka", icon: LibraryBig, group: "data", mobile: true },
  { slug: "progres", label: "Progres", icon: ChartNoAxesColumn, group: "data" },
  { slug: "langganan", label: "Langganan", icon: CreditCard, group: "akun" },
  { slug: "pengaturan", label: "Pengaturan", icon: Settings, group: "akun" },
];
