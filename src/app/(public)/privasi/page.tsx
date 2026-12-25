import { privacy } from "@/content/legal";
import { LegalPage } from "@/features/marketing/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Kebijakan Privasi", "Penjelasan tentang data yang kami kumpulkan, alasannya, dan pilihan yang kamu punya.", "/privasi");

export default function Page() {
  return <LegalPage title="Kebijakan Privasi" intro="Penjelasan tentang data yang kami kumpulkan, alasannya, dan pilihan yang kamu punya." sections={privacy} />;
}
