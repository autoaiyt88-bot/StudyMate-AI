# StudyMate AI

> Belajar Lebih Pintar, Bukan Lebih Keras.

Platform belajar berbasis AI untuk pelajar SMP, SMA/SMK, mahasiswa, dan pembelajar mandiri di Indonesia.

**Status: Fase 2 selesai (design system dan kerangka navigasi). Belum ada fitur, login, atau AI.**

| Dokumen | Isi |
|---|---|
| [Produk dan alur](docs/01-produk-dan-alur.md) | Fitur, alur pengguna, alur admin, aturan usia |
| [Arsitektur](docs/02-arsitektur.md) | Struktur folder, API, login, AI, PDF, pembayaran, keamanan |
| [Database](docs/03-database.md) | Skema, hak akses, hasil uji |
| [Biaya dan kuota](docs/04-biaya-dan-kuota.md) | Hitungan biaya AI, usulan kuota tiap paket |
| [Design system](docs/05-design-system.md) | Warna, tipografi, komponen, gerak |

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

- `http://localhost:3000/dev/komponen`: semua komponen
- `http://localhost:3000/dev/kerangka/dashboard`: navigasi aplikasi

| Perintah | Guna |
|---|---|
| `npm run lint`, `npm run typecheck` | Pemeriksaan kode |
| `npm test` | Unit test, termasuk kontras warna |
| `npx playwright install chromium`, lalu `npm run test:e2e` | Uji browser di 8 lebar layar |
| `docs/skema/uji-skema.sh` | Uji draf database (butuh PostgreSQL lokal) |
