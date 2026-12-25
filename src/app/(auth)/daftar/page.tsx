import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/features/auth/forms";

export const metadata: Metadata = { title: "Daftar", robots: { index: false } };

export default function Page() {
  return (
    <>
      <h1 className="text-title font-bold">Buat akun gratis</h1>
      <p className="mb-8 mt-2 text-fg-secondary">Tanpa kartu dan tanpa batas waktu.</p>
      <RegisterForm />
      <p className="mt-6 text-fg-secondary">Sudah punya akun? <Link href="/masuk" className="font-medium text-brand underline underline-offset-4">Masuk</Link></p>
    </>
  );
}
