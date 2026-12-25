export type LegalSection = { title: string; body: string[]; list?: string[] };

export const privacy: LegalSection[] = [
  { title: "Data yang kami kumpulkan", body: ["Kami hanya meminta data yang diperlukan agar layanan berjalan:"], list: ["Akun: nama, email, tanggal lahir, dan jenjang pendidikan.", "Email orang tua atau wali, untuk pengguna berusia 13 sampai 17 tahun.", "Isi belajar: percakapan, PDF dan foto yang kamu unggah, kuis, flashcard, dan jadwal.", "Pemakaian: waktu belajar, jumlah permintaan AI, dan catatan error.", "Transaksi: paket, nominal, status, dan metode pembayaran. Kami tidak menyimpan nomor kartu."] },
  { title: "Untuk apa data dipakai", body: ["Data dipakai untuk menjalankan fitur, menghitung kuota dan kemajuan belajar, memproses pembayaran, menjaga keamanan, dan menjawab pesanmu.", "Percakapan dan materi belajarmu tidak dipakai untuk iklan dan tidak dijual."] },
  { title: "Pihak yang memproses data", body: ["Beberapa layanan bekerja atas nama kami, dan sebagian mungkin memproses data di luar Indonesia:"], list: ["Penyedia layanan AI, untuk membuat jawaban dari pertanyaan dan materi yang kamu kirim.", "Penyedia database, penyimpanan berkas, hosting, dan email.", "Penyedia pembayaran, untuk memproses transaksi."] },
  { title: "Pengguna di bawah 18 tahun", body: ["Usia minimal pendaftaran adalah 13 tahun. Akun pengguna berusia 13 sampai 17 tahun baru aktif setelah disetujui orang tua atau wali, dan pembelian memerlukan izin terpisah.", "Orang tua atau wali dapat mencabut persetujuan atau meminta penghapusan data anaknya."] },
  { title: "Berapa lama data disimpan", body: ["Data belajar disimpan selama akunmu ada. Saat akun dihapus, data itu ikut dihapus. Catatan transaksi disimpan tanpa identitasmu selama diwajibkan oleh aturan pembukuan."] },
  { title: "Hak kamu", body: ["Kamu berhak melihat, memperbaiki, mengunduh, dan menghapus datamu, serta menarik persetujuan. Sebagian besar bisa dilakukan lewat Pengaturan. Untuk hal lain, hubungi kami lewat halaman Kontak."] },
  { title: "Keamanan", body: ["Koneksi dienkripsi, berkas disimpan secara privat, dan setiap akun hanya bisa membuka datanya sendiri. Tidak ada sistem yang sepenuhnya bebas risiko. Jika terjadi kebocoran yang memengaruhi datamu, kami akan memberi tahu sesuai aturan yang berlaku."] },
  { title: "Perubahan kebijakan", body: ["Perubahan penting diberitahukan lewat aplikasi atau email sebelum berlaku."] },
];

export const terms: LegalSection[] = [
  { title: "Tentang layanan", body: ["StudyMate AI adalah alat bantu belajar. Layanan ini tidak menggantikan guru, sekolah, atau nasihat profesional, dan tidak menjamin nilai atau kelulusan."] },
  { title: "Akun", body: ["Kamu harus berusia minimal 13 tahun dan mengisi data yang benar. Pengguna berusia 13 sampai 17 tahun memerlukan persetujuan orang tua atau wali. Jaga kata sandimu dan jangan membagikan akun."] },
  { title: "Jawaban AI", body: ["Jawaban dibuat otomatis dan bisa keliru. Periksa kembali sebelum dipakai untuk hal penting. Kamu bertanggung jawab mengikuti aturan sekolah atau kampus tentang penggunaan AI."] },
  { title: "Yang tidak diperbolehkan", body: ["Saat memakai layanan, kamu tidak boleh:"], list: ["Mengunggah materi yang melanggar hukum atau hak orang lain.", "Mencoba membuka data pengguna lain atau mengakali batas pemakaian.", "Memakai layanan untuk membuat konten berbahaya, melecehkan, atau menipu."] },
  { title: "Materi milikmu", body: ["Materi yang kamu unggah tetap milikmu. Kamu mengizinkan kami memprosesnya hanya untuk menjalankan fitur yang kamu gunakan."] },
  { title: "Paket dan pembayaran", body: ["Paket berbayar berlaku 30 hari sejak pembayaran terkonfirmasi dan tidak diperpanjang otomatis. Jika kamu memperpanjang paket yang sama sebelum habis, masa aktifnya disambung.", "Pro dan Ultimate punya batas pemakaian wajar bulanan. Harga yang berlaku adalah harga saat transaksi dibuat."] },
  { title: "Pengembalian dana", body: ["Jika kamu sudah membayar tetapi paket tidak aktif karena kesalahan kami, hubungi kami untuk perbaikan atau pengembalian dana. Ketentuan lengkapnya ditetapkan sebelum pembayaran dibuka."] },
  { title: "Penangguhan akun", body: ["Akun yang melanggar ketentuan ini dapat ditangguhkan. Kamu bisa meminta peninjauan ulang lewat halaman Kontak."] },
  { title: "Hukum yang berlaku", body: ["Ketentuan ini tunduk pada hukum Republik Indonesia."] },
];
