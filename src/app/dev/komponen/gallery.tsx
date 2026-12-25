"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { BookOpen, Flame, Inbox, Pencil, Trash2 } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { themeOptions, useTheme } from "@/components/layout/theme-options";
import { UserAvatar } from "@/components/ui/avatar";
import { Button, IconButton, PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { DashboardCard, PricingCard, Stat } from "@/components/ui/cards";
import { AIMessageBubble, ChatInput, UserMessageBubble } from "@/components/ui/chat";
import { ConfirmDialog, Drawer, Modal } from "@/components/ui/dialog";
import { Dropdown } from "@/components/ui/dropdown";
import { FileUploader } from "@/components/ui/file-uploader";
import { InputField, SearchBar } from "@/components/ui/input";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { EmptyState, ErrorState, LoadingState, SkeletonLoader } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
import { setTheme, type Theme } from "@/lib/theme";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-4 border-t border-line pt-8">
    <h2 className="text-section font-semibold">{title}</h2>
    {children}
  </section>
);

const answer = `**Fotosintesis** adalah cara tumbuhan membuat makanannya sendiri.

1. Daun menyerap cahaya matahari.
2. Air dari akar bertemu karbon dioksida dari udara.
3. Hasilnya glukosa dan oksigen.

\`\`\`
6CO2 + 6H2O + cahaya -> C6H12O6 + 6O2
\`\`\``;

/** Benar-benar membaca berkas di perangkat, tanpa mengirimnya ke mana pun. */
const readLocally = (file: File, { onProgress, signal }: { onProgress: (percent: number) => void; signal: AbortSignal }) =>
  new Promise<void>((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (event) => onProgress((event.loaded / event.total) * 100);
    reader.onload = () => resolve();
    reader.onerror = () => reject(reader.error);
    signal.addEventListener("abort", () => reader.abort());
    reader.readAsArrayBuffer(file);
  });

export function Gallery() {
  const toast = useToast();
  const theme = useTheme();
  const [dialog, setDialog] = useState<"modal" | "drawer" | "confirm" | null>(null);
  const [subject, setSubject] = useState<string>();
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("siswa@");
  const [messages, setMessages] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<1 | -1 | null>(null);
  const toggle = (name: typeof dialog) => (open: boolean) => setDialog(open ? name : null);

  return (
    <main className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:px-6">
      <header className="grid gap-4">
        <Logo />
        <h1 className="text-title font-bold">Komponen</h1>
        <p className="max-w-[65ch] text-fg-secondary">
          Halaman tinjauan untuk tim. Semua isi di sini contoh, dan halaman ini tidak ikut ke produksi. Lihat juga{" "}
          <Link href="/dev/kerangka/dashboard" className="text-brand underline underline-offset-2">kerangka aplikasi</Link>.
        </p>
        <Dropdown className="max-w-56" label="Tema" value={theme} onChange={(value) => setTheme(value as Theme)} options={themeOptions} />
      </header>

      <Section title="Tipografi">
        <p className="font-heading text-hero font-bold">Hero 40/32</p>
        <p className="font-heading text-title font-bold">Judul halaman 32/26</p>
        <p className="font-heading text-section font-semibold">Judul bagian 24/22</p>
        <p className="font-heading text-cardtitle font-semibold">Judul kartu 18/16</p>
        <p>Teks isi 15. Belajar sedikit setiap hari lebih melekat daripada semalam suntuk.</p>
        <p className="text-label text-fg-secondary">Label 13</p>
      </Section>

      <Section title="Tombol">
        <div className="flex flex-wrap items-center gap-3">
          <PrimaryButton onClick={() => toast({ tone: "success", title: "Jawaban disimpan", description: "Kamu bisa membukanya lagi di Pustaka." })}>Simpan jawaban</PrimaryButton>
          <SecondaryButton onClick={() => toast({ tone: "info", title: "Kuota kembali pukul 00.00 WIB" })}>Lihat kuota</SecondaryButton>
          <Button variant="ghost" onClick={() => toast({ tone: "error", title: "Belum tersimpan", description: "Periksa koneksi internetmu, lalu coba lagi." })}>Pesan gagal</Button>
          <Button variant="danger" onClick={() => setDialog("confirm")}>Hapus deck</Button>
          <PrimaryButton loading>Menyimpan</PrimaryButton>
          <PrimaryButton disabled>Nonaktif</PrimaryButton>
          <Tooltip content="Ganti nama deck"><IconButton icon={Pencil} label="Ganti nama" onClick={() => setDialog("modal")} /></Tooltip>
          <IconButton icon={Trash2} label="Hapus" disabled />
        </div>
      </Section>

      <Section title="Formulir">
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField label="Nama lengkap" required autoComplete="off" hint="Dipakai untuk menyapamu di aplikasi." />
          <InputField label="Email" type="email" required autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} error={/^\S+@\S+\.\S+$/.test(email) ? undefined : "Tulis email lengkap, misalnya nama@contoh.com."} />
          <InputField label="Kata sandi" type="password" required autoComplete="new-password" />
          <Dropdown label="Mata pelajaran" placeholder="Pilih mata pelajaran" value={subject} onChange={setSubject} options={[{ value: "mtk", label: "Matematika" }, { value: "fis", label: "Fisika" }, { value: "bio", label: "Biologi" }]} />
          <InputField label="Kode sekolah" disabled value="Belum tersedia" readOnly />
          <div className="grid content-end gap-1.5">
            <SearchBar label="Cari catatan" placeholder="Cari catatan" onSearch={setQuery} />
            <p role="status" className="text-label text-fg-muted">{query ? `Mencari "${query}"` : "Tekan Enter untuk mencari"}</p>
          </div>
        </div>
        <FileUploader label="Unggah materi" accept={["pdf"]} maxBytes={20 * 1024 ** 2} onUpload={readLocally} />
      </Section>

      <Section title="Dialog">
        <div className="flex flex-wrap gap-3">
          <SecondaryButton onClick={() => setDialog("modal")}>Buka modal</SecondaryButton>
          <SecondaryButton onClick={() => setDialog("drawer")}>Buka drawer</SecondaryButton>
        </div>
        <Modal open={dialog === "modal"} onOpenChange={toggle("modal")} title="Ganti nama deck" description="Nama baru langsung terlihat di Pustaka."
          footer={<><SecondaryButton onClick={() => setDialog(null)}>Batal</SecondaryButton><PrimaryButton onClick={() => { setDialog(null); toast({ tone: "success", title: "Nama diganti" }); }}>Ganti nama</PrimaryButton></>}>
          <InputField label="Nama deck" required defaultValue="Biologi bab 3" />
        </Modal>
        <Drawer open={dialog === "drawer"} onOpenChange={toggle("drawer")} title="Riwayat percakapan"><p className="text-fg-secondary">Belum ada percakapan.</p></Drawer>
        <ConfirmDialog open={dialog === "confirm"} onOpenChange={toggle("confirm")} title="Hapus deck Biologi bab 3?" consequence="Semua kartu dan riwayat hafalannya ikut terhapus. Tindakan ini tidak bisa dibatalkan." confirmLabel="Hapus deck" onConfirm={() => toast({ tone: "success", title: "Deck dihapus" })} />
      </Section>

      <Section title="Kartu dan kemajuan">
        <div className="grid gap-4 sm:grid-cols-2">
          <DashboardCard title="Minggu ini" icon={Flame}>
            <div className="grid grid-cols-2 gap-4"><Stat label="Jam belajar" value="4,5 jam" hint="Contoh isi" /><Stat label="Kuis selesai" value={null} /></div>
          </DashboardCard>
          <DashboardCard title="Penguasaan" icon={BookOpen}>
            <div className="flex items-center gap-5"><ProgressRing label="Biologi" value={72} /><div className="grid flex-1 gap-3"><ProgressBar label="Fisika" value={40} /><ProgressBar label="Kimia" value={0} /></div></div>
          </DashboardCard>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <PricingCard name="Free" priceIdr={0} summary="Untuk mulai mencoba." benefits={["5 pertanyaan per hari", "3 ringkasan PDF per bulan", "3 kuis per hari"]} current />
          <PricingCard name="Pro" priceIdr={29000} summary="Untuk belajar rutin." badge="Disarankan" benefits={["Hingga 100 pertanyaan per hari", "30 ringkasan PDF per bulan", "20 kuis per hari"]} finePrint="Berlaku batas pemakaian wajar bulanan." action={<PrimaryButton onClick={() => toast({ title: "Pembayaran belum tersedia" })}>Pilih Pro</PrimaryButton>} />
          <PricingCard name="Ultimate" priceIdr={49000} summary="Untuk persiapan ujian." benefits={["Hingga 200 pertanyaan per hari", "100 ringkasan PDF per bulan", "40 kuis per hari"]} finePrint="Berlaku batas pemakaian wajar bulanan." action={<SecondaryButton onClick={() => toast({ title: "Pembayaran belum tersedia" })}>Pilih Ultimate</SecondaryButton>} />
        </div>
        <div className="flex gap-3"><UserAvatar name="Putri Ayu Lestari" /><UserAvatar name="Bagas" /></div>
      </Section>

      <Section title="Keadaan">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-card border border-line bg-card px-4"><EmptyState icon={Inbox} title="Belum ada flashcard" description="Buat kartu pertama dari catatanmu." action={<SecondaryButton onClick={() => setDialog("modal")}>Buat kartu</SecondaryButton>} /></div>
          <div className="rounded-card border border-line bg-card px-4"><ErrorState title="Kuis gagal dimuat" description="Jawabanmu masih tersimpan di perangkat ini." onRetry={() => toast({ title: "Memuat ulang kuis" })} /></div>
          <div className="rounded-card border border-line bg-card"><LoadingState label="Memuat catatan" /></div>
          <div className="grid content-center gap-3 rounded-card border border-line bg-card p-5"><SkeletonLoader className="w-1/2" /><SkeletonLoader /><SkeletonLoader className="w-4/5" /></div>
        </div>
      </Section>

      <Section title="Percakapan">
        <div className="grid gap-5">
          <UserMessageBubble content="Jelaskan fotosintesis dengan sederhana" />
          <AIMessageBubble content={answer} feedback={feedback} onFeedback={setFeedback} onRegenerate={() => toast({ title: "Contoh ini tidak terhubung ke AI" })} />
          <AIMessageBubble content="Klorofil adalah zat hijau" status="streaming" />
          <AIMessageBubble content="" status="failed" onRegenerate={() => toast({ title: "Contoh ini tidak terhubung ke AI" })} />
          {messages.map((message, index) => <UserMessageBubble key={index} content={message} />)}
          <ChatInput onSend={(message) => setMessages((current) => [...current, message])} />
        </div>
      </Section>
    </main>
  );
}
