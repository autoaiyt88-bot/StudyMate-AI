# Produk dan Alur

## Rincian fitur

"Rilis awal" berarti wajib selesai dan teruji sebelum pengguna nyata masuk.

| Fitur | Rilis awal | Ditunda |
|---|---|---|
| AI Tutor | Chat streaming, riwayat, cari, salin, ulangi, umpan balik, tombol "lebih sederhana / contoh / ringkas / latihan" | Suara |
| Homework Solver | Teks, foto (JPG/PNG/WebP), dan PDF pendek; jawaban 5 bagian | Tulisan tangan yang sulit dibaca: AI meminta foto ulang, tidak menebak |
| PDF Summarizer | Unggah, progres, 5 bagian hasil, buat kuis dari dokumen, hapus | PDF hasil scan (tanpa teks): ditolak dengan penjelasan jelas |
| Kuis | 3 tipe soal, satu soal per layar, hasil, pembahasan, topik yang perlu diulang | Kuis bersama teman |
| Flashcard | Buat dengan AI atau manual, ubah, hapus, balik, jadwal ulang | Berbagi deck |
| Study Planner | Tugas, tenggat, prioritas, kalender, target harian | Pengingat email dan push |
| My Library | Cari, saring, urutkan, buka, ganti nama, hapus | Folder |
| Progress | Jam belajar, aktivitas mingguan, performa kuis, streak, saran | Analitik lanjutan Ultimate |
| Langganan | Midtrans Sandbox, riwayat, kedaluwarsa | Penagihan otomatis |
| Admin | 10 bagian sesuai brief | |

### Cara angka kemajuan dihitung
Tidak ada angka karangan. Jika data belum ada, tampil empty state.

- **Jam belajar:** halaman yang aktif mengirim sinyal tiap 60 detik. Sesi berhenti dihitung setelah 5 menit tanpa aktivitas.
- **Streak:** jumlah hari berturut-turut (WIB) dengan minimal 5 menit belajar atau 1 kuis selesai.
- **Penguasaan mata pelajaran:** rata-rata skor kuis 30 hari terakhir. Baru tampil setelah minimal 3 kuis.

## Aturan usia dan izin orang tua

PP No. 17 Tahun 2025 (PP Tunas) mengatur akses anak ke platform digital. Menurut pemberitaan, aturan ini berlaku sejak 28 Maret 2026. **Saya hanya membaca ringkasan berita, bukan teks resminya. Konsultasikan dengan ahli hukum sebelum rilis.**

| Usia | Yang diberitakan | Rancangan StudyMate |
|---|---|---|
| Di bawah 13 | Hanya platform khusus anak berisiko rendah, dengan izin orang tua | Pendaftaran **ditolak** pada rilis awal |
| 13 sampai di bawah 16 | Platform berisiko rendah, dengan izin orang tua | Akun terkunci sampai wali menyetujui lewat email |
| 16 sampai di bawah 18 | Izin orang tua | Sama |
| 18 ke atas | Bebas | Langsung aktif |

- **Dampak ke pasar:** sebagian siswa kelas 7 masih berusia 12 tahun, sehingga belum bisa mendaftar.
- **Pembelian:** pengguna di bawah 18 tahun butuh izin belanja terpisah dari wali. Aturan yang diberitakan membedakan usia di bawah 17 dan 17; kami memakai satu aturan yang lebih ketat agar sederhana.
- **Iklan:** tidak ada pada rilis awal.
- **Percakapan siswa:** tidak dipakai untuk iklan, dan tidak bisa dibaca admin dari dashboard.
- **Tingkat risiko platform** perlu dinilai secara resmi. Hasilnya bisa mengubah tabel di atas.

Sumber: [Bisnis.com, verifikasi pengguna anak](https://teknologi.bisnis.com/read/20260505/84/1971467/pse-simak-ini-ketentuan-verifikasi-pengguna-anak-di-pp-tunas), [Bisnis.com, transaksi anak](https://teknologi.bisnis.com/read/20260509/266/1972594/pp-tunas-wajibkan-shopee-tiktok-cs-kantongi-izin-orang-tua-untuk-transaksi-anak).

## Alur pendaftaran

```mermaid
flowchart TD
  A[Landing] --> B[Isi nama, email, sandi, tanggal lahir, jenjang]
  B --> C{Usia}
  C -->|di bawah 13| X[Belum bisa mendaftar, data tidak disimpan]
  C -->|13 sampai 17| D[Isi email wali]
  C -->|18 ke atas| E[Verifikasi email]
  D --> F[Verifikasi email siswa]
  F --> G[Halaman menunggu izin wali]
  G --> H{Keputusan wali}
  H -->|setuju| I[Dashboard]
  H -->|tolak| J[Akun tetap terkunci, bisa dihapus]
  E --> I
```

## Alur memakai AI

```mermaid
flowchart TD
  A[Kirim pertanyaan] --> B{Akun aktif, kuota dan batas biaya masih ada?}
  B -->|tidak| C[Jelaskan alasan dan kapan kuota kembali]
  B -->|ya| D[Kuota dipesan]
  D --> E[Panggil AI, jawaban mengalir]
  E -->|berhasil| F[Simpan pesan, catat token]
  E -->|gagal| G[Pesan ramah, tombol Coba lagi, kuota kembali]
```

## Alur berlangganan

```mermaid
sequenceDiagram
  actor U as Pengguna
  participant S as Server
  participant M as Midtrans
  U->>S: Pilih Pro
  S->>S: Cek izin wali, kunci harga, buat order
  S->>M: Buat transaksi
  M-->>U: Halaman pembayaran
  U->>M: Bayar
  M->>S: Webhook
  S->>S: Verifikasi tanda tangan, nominal, duplikasi
  S->>S: Aktifkan 30 hari
  U->>S: Kembali ke aplikasi
  S-->>U: Status dari database, bukan dari redirect
```

## Alur admin

```mermaid
flowchart LR
  A[Login] --> B{Peran admin di database dan verifikasi dua langkah?}
  B -->|tidak| X[404]
  B -->|ya| C[Overview]
  C --> D[Pengguna: cari, tangguhkan]
  C --> E[Paket: harga dan kuota]
  C --> F[Pembayaran]
  C --> G[AI: biaya, model, error]
  C --> H[Konten dan pengaturan]
  D & E & H --> L[(Audit log)]
```

Admin pertama dibuat manual lewat SQL di Supabase. Tidak ada tombol "jadikan admin" untuk akun biasa.
