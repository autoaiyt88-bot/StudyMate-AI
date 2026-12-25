import { notFound } from "next/navigation";
import { navigation } from "@/components/layout/navigation";
import { EmptyState } from "@/components/ui/states";

export const generateStaticParams = () => navigation.map(({ slug }) => ({ section: slug }));

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const entry = navigation.find(({ slug }) => slug === section);
  if (!entry) notFound();
  return (
    <>
      <h1 className="text-title font-bold">{entry.label}</h1>
      <div className="mt-6 rounded-card border border-line bg-card px-4">
        <EmptyState headingLevel={2} icon={entry.icon} title="Bagian ini belum dibangun" description="Halaman ini hanya memperlihatkan kerangka navigasi. Fiturnya dikerjakan pada Fase 4 dan 5." />
      </div>
    </>
  );
}
