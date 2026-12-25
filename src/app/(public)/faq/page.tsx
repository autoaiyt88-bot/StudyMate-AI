import Link from "next/link";
import { faq } from "@/content/faq";
import { Container, FaqList, PageIntro } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("FAQ", "Jawaban tentang paket, usia, privasi, dan akurasi StudyMate AI.", "/faq");

export default function Page() {
  return (
    <Container className="pb-20">
      <PageIntro title="Yang sering ditanyakan">Belum menemukan jawabannya? <Link href="/kontak" className="text-brand underline underline-offset-4">Hubungi kami</Link>.</PageIntro>
      <div className="mt-10 max-w-3xl"><FaqList items={faq} /></div>
    </Container>
  );
}
