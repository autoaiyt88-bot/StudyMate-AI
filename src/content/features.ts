import { BookOpenCheck, CalendarDays, FileText, Layers, MessageCircle, PencilRuler, type LucideIcon } from "lucide-react";

export type Feature = { id: string; name: string; icon: LucideIcon; headline: string; body: string; points: string[]; limit: string };

export const features: Feature[] = [
  {
    id: "tutor", name: "AI Tutor", icon: MessageCircle,
    headline: "Tanya sampai benar-benar paham",
    body: "Ajukan pertanyaan, lalu lanjutkan dengan pertanyaan berikutnya. Tutor menyesuaikan penjelasan dengan jenjangmu dan tidak berhenti di jawaban akhir.",
    points: ["Minta versi lebih sederhana, lebih singkat, atau dengan contoh", "Buat soal latihan dari topik yang sedang dibahas", "Riwayat percakapan bisa dicari lagi"],
    limit: "AI bisa keliru. Untuk hal penting, cocokkan dengan buku atau gurumu.",
  },
  {
    id: "pr", name: "Bantuan PR", icon: PencilRuler,
    headline: "Paham caranya, bukan cuma jawabannya",
    body: "Ketik soalnya atau unggah fotonya. Kamu mendapat konsep yang dipakai, langkah pengerjaan, jawaban akhir, dan satu contoh lain untuk dicoba sendiri.",
    points: ["Matematika, Fisika, Kimia, Biologi, Sejarah, Geografi, Bahasa Indonesia, dan Bahasa Inggris", "Menerima teks, foto, dan PDF pendek"],
    limit: "Foto yang buram atau tulisan yang sulit dibaca perlu diunggah ulang.",
  },
  {
    id: "pdf", name: "Ringkas PDF", icon: FileText,
    headline: "Materi panjang jadi catatan siap belajar",
    body: "Unggah modul atau bab buku dalam bentuk PDF. Hasilnya bukan satu paragraf pendek, melainkan catatan yang tersusun.",
    points: ["Gambaran umum dan gagasan utama", "Definisi dan poin penting", "Perkiraan soal ujian", "Berkas bisa kamu hapus kapan saja"],
    limit: "Maksimal 20 MB. PDF hasil scan yang tidak memuat teks belum didukung.",
  },
  {
    id: "kuis", name: "Kuis", icon: BookOpenCheck,
    headline: "Ketahui bagian yang belum kamu kuasai",
    body: "Pilih mata pelajaran, topik, dan tingkat kesulitan. Setelah selesai, setiap soal dilengkapi pembahasan dan saran topik yang perlu diulang.",
    points: ["Pilihan ganda, benar atau salah, dan isian singkat", "Bisa dibuat dari PDF yang sudah kamu unggah", "Semua hasil tersimpan"],
    limit: "Soal dibuat AI untuk latihan, bukan bocoran atau soal ujian resmi.",
  },
  {
    id: "flashcard", name: "Flashcard", icon: Layers,
    headline: "Ulangi di waktu yang tepat",
    body: "Kartu yang sulit muncul lebih sering, yang sudah hafal muncul lebih jarang. Kamu tidak perlu mengatur sendiri kapan harus mengulang.",
    points: ["Buat sendiri atau minta AI membuatnya", "Jadwal ulang dihitung otomatis", "Tingkat hafalan tiap kartu tercatat"],
    limit: "Hasilnya terasa kalau dibuka rutin, walau hanya beberapa menit.",
  },
  {
    id: "jadwal", name: "Jadwal Belajar", icon: CalendarDays,
    headline: "Tugas dan ujian dalam satu kalender",
    body: "Catat tugas, tenggat, dan prioritasnya. Tentukan target belajar harian yang masuk akal untukmu.",
    points: ["Tampilan kalender dan daftar", "Prioritas dan mata pelajaran", "Target harian"],
    limit: "Pengingat lewat email atau notifikasi ponsel belum tersedia.",
  },
];
