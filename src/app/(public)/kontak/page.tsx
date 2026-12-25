import { ContactForm } from "@/features/marketing/contact-form";
import { Container, PageIntro } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Kontak", "Hubungi tim StudyMate AI.", "/kontak");

export default function Page() {
  return (
    <Container className="pb-20">
      <PageIntro title="Hubungi kami">Ada pertanyaan, masalah, atau masukan? Tulis di sini. Jangan sertakan kata sandi atau data kartu.</PageIntro>
      <div className="mt-8 max-w-xl"><ContactForm /></div>
    </Container>
  );
}
