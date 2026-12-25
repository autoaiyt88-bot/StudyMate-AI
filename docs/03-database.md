# Database

Draf lengkap: [skema-draf.sql](skema/skema-draf.sql) (30 tabel). Belum diterapkan ke Supabase; dipecah menjadi migrasi pada Fase 4.

```mermaid
erDiagram
  profiles ||--o{ guardian_consents : ""
  profiles ||--o| user_roles : ""
  profiles ||--o{ subscriptions : ""
  profiles ||--o{ payments : ""
  payments ||--o| subscriptions : mengaktifkan
  payments ||--o{ payment_events : ""
  subscription_plans ||--o{ plan_limits : ""
  subscription_plans ||--o{ subscriptions : ""
  profiles ||--o{ ai_usage_logs : ""
  ai_models ||--o{ ai_usage_logs : ""
  profiles ||--o{ ai_conversations : ""
  ai_conversations ||--o{ ai_messages : ""
  profiles ||--o{ documents : ""
  documents ||--o{ document_chunks : ""
  documents ||--o| document_summaries : ""
  profiles ||--o{ quizzes : ""
  quizzes ||--o{ quiz_questions : ""
  quiz_questions ||--|| quiz_answer_keys : ""
  quizzes ||--o{ quiz_attempts : ""
  profiles ||--o{ flashcard_decks : ""
  flashcard_decks ||--o{ flashcards : ""
  profiles ||--o{ study_tasks : ""
  profiles ||--o{ study_sessions : ""
```

## Tambahan dari 20 tabel di brief

| Tabel | Alasan |
|---|---|
| `plan_limits`, `ai_models`, `system_settings` | Kuota, model, dan pengaturan bisa diubah tanpa mengubah kode |
| `payment_events` | Webhook ganda tidak diproses dua kali |
| `guardian_consents` | Izin wali |
| `quiz_answer_keys` | Kunci jawaban tidak terkirim ke browser sebelum kuis dikumpulkan |
| `document_chunks` | Proses PDF bisa dilanjutkan |
| `subjects`, `saved_materials`, `contact_messages` | Daftar mata pelajaran, catatan tersimpan, formulir kontak |

## Keputusan penting

- **Hak dicabut dulu.** Supabase memberi izin luas secara bawaan. Skema mencabut semuanya, lalu memberi izin per tabel dan per kolom.
- **Kepemilikan dijaga foreign key gabungan**, sehingga kartu tidak bisa ditaruh di deck milik orang lain.
- **Satu sumber kuota:** dihitung dari `ai_usage_logs`, tanpa penghitung terpisah yang bisa meleset. Hari berganti pukul 00.00 WIB.
- **Langganan berdasarkan waktu:** satu baris per masa aktif, dan paket kembali ke Free tanpa cron.
- **Penghapusan akun:** data belajar ikut terhapus. Catatan pembayaran dan biaya tetap ada tanpa identitas pengguna.

## Hasil uji

`docs/skema/uji-skema.sh` menjalankan 33 pemeriksaan ditambah satu uji balapan 12 permintaan serentak pada PostgreSQL 16 lokal. **Semua lulus.** Cakupannya: isolasi antar pengguna, upaya menjadi admin, kuota, batas biaya, webhook ganda dan terlambat, refund, dan kedaluwarsa.

Peran dan `auth.uid()` Supabase ditiru dalam uji ini. Auth, Storage, dan API Supabase yang asli baru diuji pada Fase 4.
