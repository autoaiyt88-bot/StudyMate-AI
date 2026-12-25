import Link from "next/link";
import { Check } from "lucide-react";
import { PrimaryButton } from "@/components/ui/button";
import { features } from "@/content/features";
import { Container, PageIntro } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Fitur", "AI Tutor, bantuan PR, ringkasan PDF, kuis, flashcard, dan jadwal belajar dalam satu aplikasi.", "/fitur");

export default function Page() {
  return (
    <Container className="pb-20">
      <PageIntro title="Enam alat belajar yang saling terhubung">Materi yang sama bisa kamu tanyakan, ringkas, ujikan, lalu ulangi. Batasan setiap fitur juga kami tulis di sini.</PageIntro>
      <nav aria-label="Daftar fitur" className="mt-6 flex flex-wrap gap-2">
        {features.map(({ id, name }) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center rounded-full border border-control px-4 text-body font-medium text-fg-secondary transition duration-150 hover:border-brand hover:text-fg">{name}</a>)}
      </nav>
      {features.map(({ id, name, icon: Icon, headline, body, points, limit }) => (
        <section key={id} id={id} className="mt-12 grid gap-6 border-t border-line pt-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="flex items-center gap-2 font-medium text-brand"><Icon aria-hidden className="size-5" />{name}</p>
            <h2 className="mt-2 text-section font-semibold">{headline}</h2>
            <p className="mt-3 text-base text-fg-secondary">{body}</p>
          </div>
          <div>
            <ul className="grid gap-3">{points.map((point) => <li key={point} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />{point}</li>)}</ul>
            <p className="mt-5 border-l-2 border-control pl-3 text-label text-fg-secondary"><span className="font-semibold text-fg">Batasan:</span> {limit}</p>
          </div>
        </section>
      ))}
      <PrimaryButton asChild className="mt-14 min-h-12 px-6"><Link href="/daftar">Mulai belajar gratis</Link></PrimaryButton>
    </Container>
  );
}
