import { terms } from "@/content/legal";
import { LegalPage } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Syarat Layanan", "Ketentuan yang berlaku saat kamu memakai StudyMate AI.", "/syarat");

export default function Page() {
  return <LegalPage title="Syarat Layanan" intro="Ketentuan yang berlaku saat kamu memakai StudyMate AI." sections={terms} />;
}
