import { Container, PageIntro } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Tentang", "Mengapa StudyMate AI dibuat dan prinsip yang kami pegang.", "/tentang");

const principles = [
  { title: "Paham lebih penting daripada cepat selesai", body: "Setiap jawaban menyertakan konsep dan langkahnya. Kami ingin kamu bisa mengerjakan soal berikutnya tanpa bantuan." },
  { title: "Jujur soal batas AI", body: "AI bisa salah. Kami menuliskan batasan setiap fitur, dan tutor dirancang untuk mengaku saat tidak yakin." },
  { title: "Data pelajar bukan barang dagangan", body: "Kami meminta data seperlunya. Percakapan belajarmu tidak dipakai untuk iklan dan tidak dijual." },
  { title: "Tanpa jebakan langganan", body: "Tidak ada perpanjangan otomatis, hitung mundur palsu, atau tombol berhenti yang disembunyikan." },
];

export default function Page() {
  return (
    <Container className="pb-20">
      <PageIntro title="Teman belajar yang sabar, kapan pun dibutuhkan">Tidak semua pelajar punya akses ke guru les, dan tidak semua orang berani bertanya di kelas. StudyMate AI dibuat supaya siapa pun di Indonesia bisa bertanya lagi, dan lagi, sampai paham.</PageIntro>
      <h2 className="mt-16 text-section font-semibold">Yang kami pegang</h2>
      <dl className="mt-6 grid gap-x-14 gap-y-8 md:grid-cols-2">
        {principles.map(({ title, body }) => <div key={title} className="border-t border-line pt-5"><dt className="font-heading text-cardtitle font-semibold">{title}</dt><dd className="mt-2 text-fg-secondary">{body}</dd></div>)}
      </dl>
    </Container>
  );
}
