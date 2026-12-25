import { Logo } from "@/components/layout/logo";

// Sementara: digantikan landing page di Fase 3.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-16">
      <Logo />
      <h1 className="text-hero font-bold">Belajar lebih pintar, bukan lebih keras.</h1>
      <p className="text-body text-fg-secondary">
        StudyMate AI sedang dibangun. Halaman ini akan digantikan situs lengkap pada tahap berikutnya.
      </p>
    </main>
  );
}
