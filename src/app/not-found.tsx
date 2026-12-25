import Link from "next/link";
import { Compass } from "lucide-react";
import { PrimaryButton } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <EmptyState
        headingLevel={1}
        icon={Compass}
        title="Halaman tidak ditemukan"
        description="Alamatnya mungkin salah ketik, atau halamannya sudah dipindahkan."
        action={<PrimaryButton asChild><Link href="/">Kembali ke beranda</Link></PrimaryButton>}
      />
    </main>
  );
}
