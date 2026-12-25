import { AppShell } from "@/components/layout/app-shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppShell basePath="/dev/kerangka" user={{ name: "Pengguna Contoh", planName: "Free" }} notifications={[]}>{children}</AppShell>;
}
