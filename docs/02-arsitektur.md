# Arsitektur

Satu aplikasi Next.js (App Router, TypeScript) untuk situs publik, dashboard, dan admin, dengan Supabase sebagai database, login, dan penyimpanan berkas.

```mermaid
flowchart LR
  B[Browser] --> N[Next.js di Vercel]
  B -->|baca data sendiri, dijaga RLS| P[(Supabase Postgres)]
  B -->|unggah lewat URL bertanda tangan| S[(Supabase Storage)]
  N --> P
  N --> S
  N --> A[Penyedia AI]
  N --> M[Midtrans]
  M -->|webhook| N
```

## Struktur folder

```
src/
  app/
    (public)/        landing, fitur, harga, tentang, faq, kontak, privasi, syarat
    (auth)/          masuk, daftar, lupa-sandi, izin-wali/[token]
    (app)/           dashboard, tutor, pr, pdf, kuis, flashcard, jadwal, pustaka, progres, langganan, pengaturan
    admin/
    api/             route yang butuh streaming atau dipanggil pihak luar
  components/ui/     tombol, input, modal, dan komponen dasar lain
  features/<fitur>/  komponen, server action, query, dan validasi per fitur
  server/
    ai/              kontrak, penyedia, prompt, kuota
    payments/        midtrans, webhook
    auth/            requireUser, requireActiveUser, requireAdmin
    db/              klien Supabase
  lib/               util murni (spaced repetition, tanggal WIB, format rupiah)
supabase/migrations/
tests/               unit, integrasi, e2e
```

Folder `server/` ditandai `server-only`, sehingga build gagal bila kodenya terbawa ke browser.

## API

Operasi sederhana (tugas, flashcard, ganti nama) memakai Server Action. Route API hanya untuk ini:

| Route | Guna |
|---|---|
| `POST /api/ai/chat` | Tutor dan Homework, streaming |
| `POST /api/ai/quiz`, `POST /api/ai/flashcards` | Hasil terstruktur, divalidasi skema |
| `POST /api/documents` | Validasi dan URL unggah bertanda tangan |
| `POST /api/documents/[id]/process` | Memproses satu langkah, bisa dilanjutkan |
| `POST /api/quiz-attempts/[id]/submit` | Penilaian di server |
| `POST /api/study-sessions/heartbeat` | Jam belajar |
| `POST /api/payments` | Buat transaksi |
| `POST /api/webhooks/midtrans` | Notifikasi pembayaran |

Format error seragam: `{ error: { code, message } }`, dengan `message` berbahasa Indonesia yang siap ditampilkan.

## Login dan hak akses

- Supabase Auth dengan email dan sandi, verifikasi email, reset sandi, dan sesi di cookie `HttpOnly`.
- Tiga lapis pemeriksaan: pengalihan rute, pemeriksaan ulang di setiap aksi server, lalu RLS di database.
- Admin wajib verifikasi dua langkah (TOTP). Perannya dibaca dari `user_roles` di server.
- Kunci `service_role` hanya dipakai di `server/`.

## AI

```ts
interface AIProvider {
  readonly capabilities: { images: boolean };
  stream(req: AIRequest, signal: AbortSignal): AsyncIterable<AIEvent>; // teks, lalu pemakaian token
  generate<T>(req: AIRequest, schema: ZodType<T>, signal: AbortSignal): Promise<{ data: T; usage: Usage }>;
}
```

Urutan setiap permintaan:

1. Cek login, status akun, dan panjang input.
2. `reserve_ai_usage` memesan kuota. Kunci per pengguna mencegah dua permintaan serentak lolos di sisa kuota terakhir.
3. Panggil AI dengan batas output dan batas waktu 60 detik.
4. `settle_ai_usage` mencatat token dan biaya nyata, juga saat pengguna menutup halaman.

- **Penyedia belum ditetapkan.** Pilihan model disimpan di `ai_models`. Fase 5 menguji kandidat pada sekitar 50 soal kurikulum Indonesia sebelum dipilih.
- **Prompt injection:** isi PDF dan foto diperlakukan sebagai data. AI tidak diberi alat atau akses ke data lain, dan Markdown dirender tanpa HTML mentah serta tanpa gambar eksternal.
- **Keamanan anak:** prompt sistem menolak konten tidak pantas dan mengarahkan ke bantuan orang dewasa pada topik krisis.
- **AI tidak tersedia:** tampil pesan error. Tidak pernah ada jawaban palsu.

## Pemrosesan PDF

1. Server memvalidasi jenis, ukuran (maksimum 20 MB), dan kuota.
2. Browser mengunggah langsung ke bucket privat, karena fungsi Vercel membatasi ukuran body permintaan.
3. Server memeriksa isi berkas sebenarnya, mengekstrak teks, dan memecahnya menjadi potongan.
4. Tiap panggilan meringkas beberapa potongan dan menyimpan hasilnya. Koneksi putus berarti lanjut, bukan ulang.
5. Ringkasan akhir digabung dan disimpan.

Berkas hanya dibuka lewat URL bertanda tangan yang berlaku 60 detik. Menghapus dokumen juga menghapus berkasnya.

## Pembayaran

- Midtrans Snap, mode sandbox lebih dulu dengan label "Mode uji coba".
- Tanda tangan webhook: `SHA512(order_id + status_code + gross_amount + server_key)`, memakai `gross_amount` persis seperti diterima dan perbandingan waktu-konstan. Formula ini dicocokkan lagi dengan dokumentasi resmi pada Fase 6.
- Setelah tanda tangan lolos, server menanyakan ulang status ke Midtrans, lalu memanggil `apply_payment_event`.
- Transaksi yang tak pernah mendapat webhook dicocokkan saat pengguna membuka halaman langganan.
- Perpanjangan manual: pengingat di aplikasi pada H-7 dan H-1. Tidak ada tagihan otomatis.
- Pro yang naik ke Ultimate langsung mendapat Ultimate, tetapi sisa hari Pro tetap berjalan dan tidak dikonversi. Hal ini diberitahukan sebelum membayar.

## Keamanan lain

- Header: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, dan larangan iframe.
- CSRF: cookie `SameSite=Lax`, ditambah pemeriksaan Origin di route yang mengubah data.
- Rate limit: AI lewat database, login lewat Supabase, formulir kontak per alamat IP.
- Log tidak memuat isi chat, email, atau token.
- Data dikirim ke penyedia AI, yang kemungkinan berada di luar negeri. Ini wajib dijelaskan di Kebijakan Privasi dan ditinjau terhadap UU PDP.

## Pengujian

Vitest untuk unit dan integrasi, PostgreSQL asli untuk RLS, Playwright untuk alur utama di 8 lebar layar, dan axe untuk aksesibilitas. Semua dijalankan di GitHub Actions.

## Dependensi yang perlu persetujuan

`next`, `react`, `tailwindcss`, komponen shadcn/ui (Radix), `lucide-react`, `motion`, `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `react-markdown`, `katex` (rumus), `unpdf` (teks PDF), SDK penyedia AI, serta alat uji `vitest`, `@playwright/test`, dan `eslint`. Grafik dibuat dengan SVG sendiri, dan Midtrans dipanggil lewat HTTP biasa.
