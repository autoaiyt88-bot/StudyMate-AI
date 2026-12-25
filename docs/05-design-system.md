# Design System

Arah: tenang, padat informasi, dan fokus belajar. Ungu dipakai untuk aksi utama dan penanda aktif saja; gradien hanya di hero dan logo.

## Warna

Palet brief dipakai, dengan koreksi kecil karena beberapa pasangan tidak memenuhi kontras WCAG AA (4,5:1 untuk teks biasa). Rasio di bawah sudah dihitung.

| Masalah | Rasio | Solusi | Rasio baru |
|---|---:|---|---:|
| Teks putih di tombol `#8B5CF6` | 4,23 | Tombol `#7C3AED` | 5,70 |
| Teks redup `#718096` di kartu gelap | 4,09 | `#8593AB` | 5,28 |
| Teks ungu `#8B5CF6` di kartu gelap | 3,88 | `#A78BFA` | 6,03 |
| Teks error `#EF4444` di kartu gelap | 4,36 | `#F87171` | 5,93 |
| Teks sekunder terang `#64748B` di `#F7F8FC` | 4,48 | `#5B6A80` | 5,18 |
| Hijau, kuning, biru status di putih | 2,1–2,3 | `#166534`, `#9A4408`, `#0369A1` | 5,9–7,1 |

Warna asli tetap dipakai untuk ikon, grafik, dan aksen dekoratif di mode gelap.

| Token | Gelap (bawaan) | Terang |
|---|---|---|
| `bg` | `#0B1020` | `#F7F8FC` |
| `bg-subtle` | `#11182B` | `#FFFFFF` |
| `card` | `#151F35` | `#FFFFFF` |
| `elevated` | `#1B2740` | `#FFFFFF` + bayangan |
| `hover` | `#1B2740` | `#EEF0F6` |
| `text` | `#F8FAFC` | `#172033` |
| `text-secondary` | `#A7B3C8` | `#5B6A80` |
| `text-muted` | `#8593AB` | `#5B6A80` |
| `primary` (tombol) | `#7C3AED` | `#7C3AED` |
| `primary-text` | `#A78BFA` | `#7C3AED` |
| `accent` | `#38BDF8` | `#0369A1` |
| `success` / `warning` / `error` | `#22C55E` / `#F59E0B` / `#F87171` | `#166534` / `#9A4408` / `#B91C1C` |
| `border` | putih 8% | `#E5E7EB` |

Garis input memakai warna lebih tegas dari `border`, minimal 3:1. Status selalu disertai ikon atau teks, tidak hanya warna.

## Tipografi

Manrope untuk judul, Inter untuk isi, dihosting sendiri lewat `next/font`.

| Gaya | Desktop | Ponsel | Tebal |
|---|---|---|---|
| Hero | 40 | 32 | 700 |
| Judul halaman | 32 | 26 | 700 |
| Judul bagian | 24 | 22 | 600 |
| Judul kartu | 18 | 16 | 600 |
| Isi | 16 (chat), 15 (UI) | 16 | 400 |
| Label | 13 | 13 | 500 |

## Tata letak

- Spasi: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- Radius: 8 untuk kontrol, 12 untuk kartu, 16 untuk modal.
- **1024px ke atas:** sidebar 250px, header 72px, lebar konten maksimum 1440px. Lebar teks chat dibatasi sekitar 72 karakter.
- **768–1023px:** sidebar menyusut menjadi ikon.
- **Di bawah 768px:** navigasi bawah berisi Beranda, Tutor, Kuis, Pustaka, dan Lainnya. Target sentuh minimal 44px.

Beranda tidak dibuat sebagai deretan kartu seragam. Urutannya: lanjutkan belajar terakhir, aksi cepat, agenda hari ini, lalu angka kemajuan. Pengguna baru melihat tiga langkah awal, bukan deretan angka nol.

## Komponen

23 komponen dari brief dibuat di Fase 2, masing-masing dengan keadaan normal, hover, fokus, tekan, memuat, nonaktif, dan error bila berlaku. Halaman `/dev/komponen` dan `/dev/kerangka/dashboard` menampilkannya untuk ditinjau. Keduanya hanya ada di mode pengembangan.

## Gerak

| Jenis | Durasi |
|---|---|
| Hover dan tekan | 150ms |
| Transisi komponen | 200ms |
| Modal dan drawer | 240ms |

Jika `prefers-reduced-motion` aktif, pergerakan dihilangkan dan hanya perubahan transparansi yang tersisa.
