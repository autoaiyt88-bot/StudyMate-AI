/** Nilai awal. Mulai Fase 6 dibaca dari database agar bisa diubah admin. */
export const plans = [
  { id: "free", name: "Free", priceIdr: 0, summary: "Cukup untuk mencoba dan belajar ringan.", question: "5 per hari", pdf: "3 per bulan", quiz: "3 per hari", flashcard: "1 per hari", history: "30 hari", analytics: false },
  { id: "pro", name: "Pro", priceIdr: 29000, summary: "Untuk belajar hampir setiap hari.", question: "Hingga 100 per hari", pdf: "30 per bulan", quiz: "20 per hari", flashcard: "10 per hari", history: "Tanpa batas", analytics: false },
  { id: "ultimate", name: "Ultimate", priceIdr: 49000, summary: "Untuk masa persiapan ujian yang padat.", question: "Hingga 200 per hari", pdf: "100 per bulan", quiz: "40 per hari", flashcard: "30 per hari", history: "Tanpa batas", analytics: true },
] as const;

export const fairUse =
  "Pro dan Ultimate punya batas pemakaian wajar bulanan, karena setiap jawaban AI ada biayanya. Batas harian adalah jumlah tertinggi dalam satu hari, bukan jatah yang bisa dipakai penuh setiap hari selama sebulan. Sisa pemakaianmu selalu terlihat di aplikasi.";
