import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/features/auth/forms";

export const metadata: Metadata = { title: "Masuk", robots: { index: false } };

export default function Page() {
  return (
    <>
      <h1 className="text-title font-bold">Masuk ke akunmu</h1>
      <p className="mb-8 mt-2 text-fg-secondary">Lanjutkan belajar dari terakhir kali.</p>
      <LoginForm />
      <p className="mt-6 text-fg-secondary">Belum punya akun? <Link href="/daftar" className="font-medium text-brand underline underline-offset-4">Daftar gratis</Link></p>
    </>
  );
}
