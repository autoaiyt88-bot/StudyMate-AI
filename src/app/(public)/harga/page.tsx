import Link from "next/link";
import { plans } from "@/content/plans";
import { Container, PageIntro, PricingGrid } from "@/features/marketing/sections";
import { formatRupiah } from "@/lib/format";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Harga", "Paket Free, Pro Rp29.000, dan Ultimate Rp49.000 per bulan. Tanpa perpanjangan otomatis.", "/harga");

const rows = [["Pertanyaan ke tutor dan bantuan PR", "question"], ["Ringkasan PDF", "pdf"], ["Kuis", "quiz"], ["Flashcard dari AI", "flashcard"], ["Riwayat percakapan", "history"]] as const;

export default function Page() {
  return (
    <Container className="pb-20">
      <PageIntro title="Harga yang jelas dari awal">Bayar per 30 hari. Tidak ada perpanjangan otomatis, jadi tidak ada tagihan yang tiba-tiba muncul.</PageIntro>
      <div className="mt-10"><PricingGrid /></div>
      <h2 className="mt-16 text-section font-semibold">Perbandingan lengkap</h2>
      <div role="region" aria-label="Tabel perbandingan paket" tabIndex={0} className="mt-5 overflow-x-auto rounded-card border border-line bg-card">
        <table className="w-full min-w-[640px] text-left">
          <thead><tr className="border-b border-line"><th scope="col" className="p-4 font-medium text-fg-secondary">Isi paket</th>{plans.map((plan) => <th key={plan.id} scope="col" className="p-4 font-semibold">{plan.name} <span className="block text-label font-normal text-fg-secondary">{formatRupiah(plan.priceIdr)}</span></th>)}</tr></thead>
          <tbody className="[&_tr:not(:last-child)]:border-b">
            {rows.map(([label, key]) => <tr key={key}><th scope="row" className="p-4 font-normal text-fg-secondary">{label}</th>{plans.map((plan) => <td key={plan.id} className="p-4">{plan[key]}</td>)}</tr>)}
            <tr><th scope="row" className="p-4 font-normal text-fg-secondary">Flashcard buatan sendiri dan jadwal belajar</th>{plans.map((plan) => <td key={plan.id} className="p-4">Ya</td>)}</tr>
            <tr><th scope="row" className="p-4 font-normal text-fg-secondary">Analitik belajar lanjutan</th>{plans.map((plan) => <td key={plan.id} className="p-4">{plan.analytics ? "Ya" : "Tidak"}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="mt-8 text-fg-secondary">Ada pertanyaan soal paket? Baca <Link href="/faq" className="text-brand underline underline-offset-4">FAQ</Link> atau <Link href="/kontak" className="text-brand underline underline-offset-4">hubungi kami</Link>.</p>
    </Container>
  );
}
