import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { PricingCard } from "@/components/ui/cards";
import { Notice } from "@/components/ui/choice";
import type { LegalSection } from "@/content/legal";
import { fairUse, plans } from "@/content/plans";
import { cn } from "@/lib/cn";

export const Container = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("mx-auto w-full max-w-6xl px-4 md:px-6", className)}>{children}</div>
);

export const PageIntro = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="max-w-[60ch] pt-10 md:pt-16">
    <h1 className="text-hero font-bold">{title}</h1>
    <p className="mt-4 text-base text-fg-secondary">{children}</p>
  </div>
);

export function PricingGrid() {
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const Cta = plan.id === "pro" ? PrimaryButton : SecondaryButton;
          return (
            <PricingCard key={plan.id} name={plan.name} priceIdr={plan.priceIdr} summary={plan.summary} badge={plan.id === "pro" ? "Untuk belajar rutin" : undefined}
              benefits={[`Pertanyaan: ${plan.question.toLowerCase()}`, `Ringkasan PDF: ${plan.pdf}`, `Kuis: ${plan.quiz}`, `Flashcard dari AI: ${plan.flashcard}`]}
              finePrint={plan.priceIdr > 0 ? "Berlaku 30 hari, tidak diperpanjang otomatis." : "Gratis tanpa batas waktu, tanpa kartu."}
              action={<Cta asChild><Link href="/daftar">{plan.id === "free" ? "Mulai gratis" : `Mulai, lalu pilih ${plan.name}`}</Link></Cta>} />
          );
        })}
      </div>
      <p className="mt-5 max-w-[75ch] text-label text-fg-secondary">{fairUse}</p>
    </>
  );
}

export const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="divide-y divide-line border-y border-line">
    {items.map(({ q, a }) => (
      <details key={q} className="group">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden">
          {q}<ChevronDown aria-hidden className="size-5 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <p className="max-w-[70ch] pb-5 text-fg-secondary">{a}</p>
      </details>
    ))}
  </div>
);

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <Container className="pb-20">
      <PageIntro title={title}>{intro}</PageIntro>
      <div className="mt-8 max-w-[70ch]">
        <Notice title="Draf, belum berlaku">Dokumen ini masih ditinjau dan akan dilengkapi dengan identitas badan usaha serta tanggal berlaku sebelum layanan dibuka.</Notice>
        {sections.map((section, index) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-section font-semibold">{index + 1}. {section.title}</h2>
            {section.body.map((paragraph) => <p key={paragraph} className="mt-3 text-base text-fg-secondary">{paragraph}</p>)}
            {section.list && <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-fg-secondary marker:text-brand">{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
      </div>
    </Container>
  );
}
