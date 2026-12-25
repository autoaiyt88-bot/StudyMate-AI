# Biaya AI dan Kuota

**Kesimpulan: kuota jumlah saja tidak cukup. Pro yang dipakai penuh rugi bahkan dengan model termurah di tabel ini, jadi setiap paket perlu batas biaya bulanan.**

## Dasar hitungan

- Kurs Rp18.420 per USD ([Databoks, 23 Desember 2026](https://databoks.katadata.co.id/en/market/statistics/32ec67c22c32882/rupiah-exchange-rate-strengthens-to-idr-184176-per-us-dollar-wednesday-23-december-2026)).
- Token per permintaan adalah **asumsi** dan diganti data nyata pada Fase 5: pertanyaan 3.000 masuk / 900 keluar, PDF 45.000 / 5.000, kuis 1.500 / 3.500.
- Harga model Claude per sejuta token (masuk/keluar), dari daftar bertanggal 10 Desember 2026. Penyedia lain belum dibandingkan.

| Model | Harga | 1 pertanyaan | 1 PDF | 1 kuis |
|---|---|---:|---:|---:|
| Haiku 5.5 | $0,10 / $0,50 | Rp14 | Rp129 | Rp35 |
| Sonnet 5.6 | $2 / $10 | Rp276 | Rp2.579 | Rp700 |
| Opus 5.6 | $4 / $20 | Rp553 | Rp5.158 | Rp1.400 |

## Biaya per pengguna per bulan

| Skenario | Haiku 5.5 | Sonnet 5.6 | Pendapatan bersih* |
|---|---:|---:|---:|
| Pro wajar (300 tanya, 8 PDF, 30 kuis) | Rp6.226 | Rp124.519 | Rp28.797 |
| Pro penuh (100 tanya/hari, 30 PDF, 20 kuis/hari) | **Rp66.312** | Rp1.326.240 | Rp28.797 |
| Ultimate wajar (600 tanya, 20 PDF, 60 kuis) | Rp12.968 | Rp259.354 | Rp48.657 |
| Free penuh, kuota brief (5 tanya, 2 PDF, 3 kuis per hari) | Rp12.958 | Rp259.169 | Rp0 |

*Setelah biaya QRIS 0,7%, sebelum pajak, hosting, dan email. Angka 0,7% berasal dari sumber pihak ketiga. Virtual account disebut Rp4.000 per transaksi, atau sekitar 14% dari harga Pro, sehingga QRIS sebaiknya diutamakan. Konfirmasi di [halaman harga Midtrans](https://docs.midtrans.com/docs/pricing).

## Usulan kuota

Semua angka bisa diubah admin.

| | Free | Pro Rp29.000 | Ultimate Rp49.000 |
|---|---|---|---|
| Pertanyaan (Tutor + Homework) | 5/hari | 100/hari | 200/hari |
| Ringkasan PDF | **3/bulan** | 30/bulan | 100/bulan |
| Kuis | 3/hari | 20/hari | 40/hari |
| Flashcard dengan AI | 1/hari | 10/hari | 30/hari |
| Batas biaya AI per bulan | Rp1.500 | Rp10.000 | Rp18.000 |

- **PDF Free diubah** dari 2/hari menjadi 3/bulan. Dengan angka di brief, Free mendapat sekitar 60 per bulan, lebih banyak dari Pro.
- **Batas biaya harus jujur.** Dengan Haiku 5.5, Rp10.000 setara sekitar 720 pertanyaan per bulan, bukan 3.000. Halaman harga wajib menulis "hingga 100/hari, dengan batas pemakaian wajar bulanan" beserta penjelasannya. Pengguna melihat sisa pemakaian dan diberi tahu pada 80%.
- **Model:** semua fitur mulai dari model hemat. Model yang lebih mahal untuk Homework hanya dipakai bila uji mutu menunjukkan perlu.
