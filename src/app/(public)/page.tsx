import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { faq } from "@/content/faq";
import { features } from "@/content/features";
import { LevelDemo } from "@/features/marketing/level-demo";
import { Container, FaqList, PricingGrid } from "@/features/marketing/sections";
import { FlashcardDemo, QuizDemo } from "@/features/marketing/study-demos";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  { title: "Bawa materimu", body: "Ketik pertanyaan, foto soal, atau unggah PDF dari guru dan dosenmu." },
  { title: "Pahami penjelasannya", body: "Baca langkah demi langkah sesuai jenjangmu, lalu tanyakan bagian yang masih membingungkan." },
  { title: "Uji ingatanmu", body: "Ubah materi yang sama menjadi kuis dan flashcard, lalu ulangi sesuai jadwal." },
];

const situations = [
  { who: "Kelas 8, besok ulangan IPA", how: "Minta tutor menjelaskan sistem pencernaan dengan sederhana, lalu kerjakan kuis 10 soal untuk mencari bagian yang belum paham." },
  { who: "Kelas 12, tiga bulan sebelum ujian", how: "Susun jadwal per mata pelajaran, ulangi flashcard rumus setiap pagi, dan pantau skor kuis tiap minggu." },
  { who: "Mahasiswa, jurnal 40 halaman", how: "Ringkas PDF menjadi gagasan utama dan definisi, lalu buat perkiraan soal untuk bahan diskusi." },
];

const pick = (id: string) => features.find((feature) => feature.id === id)!;

function FeatureText({ id }: { id: string }) {
  const { name, icon: Icon, headline, body } = pick(id);
  return (
    <div>
      <p className="flex items-center gap-2 text-label font-medium text-brand"><Icon aria-hidden className="size-4" />{name}</p>
      <h3 className="mt-2 text-cardtitle font-semibold">{headline}</h3>
      <p className="mt-2 text-fg-secondary">{body}</p>
    </div>
  );
}

const panel = "rounded-card border border-line bg-card p-5 md:p-6";

export default function Home() {
  return (
    <>
      <Container className="grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <h1 className="text-[2.25rem] font-bold leading-[1.1] md:text-[3rem] lg:text-[3.5rem]">Ubah cara kamu belajar dengan AI.</h1>
          <p className="mt-5 max-w-[48ch] text-base text-fg-secondary md:text-lg">Tutor yang menjelaskan sesuai jenjangmu, meringkas materi panjang, dan menguji sampai kamu benar-benar paham.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton asChild className="min-h-12 px-6"><Link href="/daftar">Mulai belajar gratis</Link></PrimaryButton>
            <SecondaryButton asChild className="min-h-12 px-6"><Link href="#fitur">Lihat fitur</Link></SecondaryButton>
          </div>
        </div>
        <LevelDemo />
      </Container>

      <section id="fitur" className="border-t border-line bg-subtle py-16 md:py-20">
        <Container>
          <h2 className="max-w-[24ch] text-title font-bold">Dari belum paham sampai siap ujian</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className={cn(panel, "grid gap-6 md:col-span-2 lg:grid-cols-2 lg:items-center lg:gap-12")}><FeatureText id="kuis" /><QuizDemo /></div>
            <div className={cn(panel, "flex flex-col justify-between gap-6")}><FeatureText id="flashcard" /><FlashcardDemo /></div>
            <div className={cn(panel, "flex flex-col justify-between gap-6")}>
              <FeatureText id="pdf" />
              <ol className="rounded-card border border-line bg-canvas px-5 py-2 text-body">
                {["Gambaran umum", "Gagasan utama", "Definisi penting", "Poin penting", "Perkiraan soal ujian"].map((part, index) => (
                  <li key={part} className="flex gap-4 border-b border-line py-2 last:border-0"><span aria-hidden className="tabular-nums text-fg-muted">{index + 1}</span>{part}</li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">{["tutor", "pr", "jadwal"].map((id) => <FeatureText key={id} id={id} />)}</div>
          <SecondaryButton asChild className="mt-10"><Link href="/fitur">Lihat rincian semua fitur</Link></SecondaryButton>
        </Container>
      </section>

      <Container className="grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-title font-bold">Cara kerjanya</h2>
        <ol className="grid gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[3rem_1fr] border-t border-line pt-6">
              <span aria-hidden className="font-heading text-section font-bold text-brand">{index + 1}</span>
              <div><h3 className="text-cardtitle font-semibold">{step.title}</h3><p className="mt-1 max-w-[60ch] text-fg-secondary">{step.body}</p></div>
            </li>
          ))}
        </ol>
      </Container>

      <section className="border-t border-line bg-subtle py-16 md:py-20">
        <Container>
          <h2 className="text-title font-bold">Bisa dipakai untuk apa saja?</h2>
          <p className="mt-3 text-fg-secondary">Contoh situasi untuk memberi gambaran, bukan testimoni pengguna.</p>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {situations.map(({ who, how }) => <div key={who}><dt className="font-heading text-cardtitle font-semibold">{who}</dt><dd className="mt-2 text-fg-secondary">{how}</dd></div>)}
          </dl>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <h2 className="text-title font-bold">Mulai gratis, tambah kalau perlu</h2>
        <div className="mt-8"><PricingGrid /></div>
      </Container>

      <section className="border-t border-line bg-subtle py-16 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div><h2 className="text-title font-bold">Yang sering ditanyakan</h2><Link href="/faq" className="mt-3 inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">Baca semua FAQ</Link></div>
          <FaqList items={faq.slice(0, 5)} />
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <h2 className="max-w-[22ch] text-hero font-bold">Ada materi yang belum kamu pahami hari ini?</h2>
        <PrimaryButton asChild className="mt-6 min-h-12 px-6"><Link href="/daftar">Mulai belajar gratis</Link></PrimaryButton>
      </Container>
    </>
  );
}
