import type { Metadata } from "next";
import Link from "next/link";
import { ForgotForm } from "@/features/auth/forms";

export const metadata: Metadata = { title: "Lupa kata sandi", robots: { index: false } };

export default function Page() {
  return (
    <>
      <h1 className="text-title font-bold">Ganti kata sandi</h1>
      <p className="mb-8 mt-2 text-fg-secondary">Kami akan mengirim tautan ke emailmu.</p>
      <ForgotForm />
      <p className="mt-6 text-fg-secondary">Sudah ingat? <Link href="/masuk" className="font-medium text-brand underline underline-offset-4">Kembali masuk</Link></p>
    </>
  );
}
