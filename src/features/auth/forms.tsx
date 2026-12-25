"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { PrimaryButton } from "@/components/ui/button";
import { Checkbox, Notice } from "@/components/ui/choice";
import { Dropdown } from "@/components/ui/dropdown";
import { InputField } from "@/components/ui/input";
import { useForm } from "@/lib/use-form";
import { ADULT_AGE, ageOn, forgotSchema, loginSchema, MIN_AGE, registerSchema, todayInJakarta, type ForgotInput, type LoginInput, type RegisterInput } from "@/lib/form-schemas";

const link = "font-medium text-brand underline underline-offset-4";

/** Selama `onSubmit` belum dihubungkan ke server, tombol nonaktif dan alasannya ditulis jelas. */
function SubmitArea({ ready, status, label, pendingTitle, children }: { ready: boolean; status: string; label: string; pendingTitle: string; children?: ReactNode }) {
  return (
    <>
      {status === "failed" && <p role="alert" className="text-error">Belum berhasil. Isianmu masih ada, coba kirim lagi.</p>}
      {!ready && <Notice title={pendingTitle}>{children}</Notice>}
      <PrimaryButton type="submit" loading={status === "submitting"} disabled={!ready} className="w-full">{label}</PrimaryButton>
    </>
  );
}

export function LoginForm({ onSubmit }: { onSubmit?: (value: LoginInput) => Promise<void> }) {
  const form = useForm({ email: "", password: "" }, () => loginSchema, onSubmit);
  return (
    <form onSubmit={form.submit} noValidate className="grid gap-5">
      <InputField label="Email" type="email" required autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set("email", e.target.value)} />
      <div>
        <InputField label="Kata sandi" type="password" required autoComplete="current-password" value={form.values.password} error={form.errors.password} onChange={(e) => form.set("password", e.target.value)} />
        <Link href="/lupa-sandi" className={`${link} mt-1 inline-flex min-h-11 items-center text-label`}>Lupa kata sandi?</Link>
      </div>
      <SubmitArea ready={!!onSubmit} status={form.status} label="Masuk" pendingTitle="Login belum dibuka">Kami sedang menyiapkan sistem akun.</SubmitArea>
    </form>
  );
}

export function ForgotForm({ onSubmit }: { onSubmit?: (value: ForgotInput) => Promise<void> }) {
  const form = useForm({ email: "" }, () => forgotSchema, onSubmit);
  if (form.status === "sent") return <p role="status">Jika email itu terdaftar, tautan untuk mengganti kata sandi sudah kami kirim. Periksa juga folder spam.</p>;
  return (
    <form onSubmit={form.submit} noValidate className="grid gap-5">
      <InputField label="Email" type="email" required autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set("email", e.target.value)} />
      <SubmitArea ready={!!onSubmit} status={form.status} label="Kirim tautan" pendingTitle="Belum tersedia">Reset kata sandi dibuka bersamaan dengan login.</SubmitArea>
    </form>
  );
}

export function RegisterForm({ onSubmit }: { onSubmit?: (value: RegisterInput) => Promise<void> }) {
  const form = useForm(
    { fullName: "", email: "", password: "", birthDate: "", educationLevel: "", guardianEmail: "", acceptTerms: false },
    () => registerSchema(todayInJakarta()), onSubmit,
  );
  const { values, errors, set } = form;
  const age = values.birthDate ? ageOn(values.birthDate, todayInJakarta()) : null;
  return (
    <form onSubmit={form.submit} noValidate className="grid gap-5">
      <InputField label="Nama" required autoComplete="name" value={values.fullName} error={errors.fullName} onChange={(e) => set("fullName", e.target.value)} />
      <InputField label="Email" type="email" required autoComplete="email" value={values.email} error={errors.email} onChange={(e) => set("email", e.target.value)} />
      <InputField label="Kata sandi" type="password" required autoComplete="new-password" hint="Minimal 8 karakter." value={values.password} error={errors.password} onChange={(e) => set("password", e.target.value)} />
      <div className="grid items-start gap-5 sm:grid-cols-2">
        <InputField label="Tanggal lahir" type="date" required autoComplete="bday" value={values.birthDate} error={errors.birthDate} onChange={(e) => set("birthDate", e.target.value)} />
        <Dropdown label="Jenjang" placeholder="Pilih jenjang" value={values.educationLevel} error={errors.educationLevel} onChange={(value) => set("educationLevel", value)}
          options={[{ value: "smp", label: "SMP" }, { value: "sma_smk", label: "SMA/SMK" }, { value: "kuliah", label: "Kuliah" }, { value: "umum", label: "Umum" }]} />
      </div>
      {age !== null && age < MIN_AGE && <Notice title="Kamu belum bisa mendaftar">Usia minimal {MIN_AGE} tahun. Sampai saat itu, belajarlah bersama orang tua atau gurumu, ya.</Notice>}
      {age !== null && age >= MIN_AGE && age < ADULT_AGE && (
        <InputField label="Email orang tua atau wali" type="email" required autoComplete="off" hint="Akunmu aktif setelah mereka menyetujui lewat email." value={values.guardianEmail} error={errors.guardianEmail} onChange={(e) => set("guardianEmail", e.target.value)} />
      )}
      <Checkbox checked={values.acceptTerms} error={errors.acceptTerms} onChange={(e) => set("acceptTerms", e.target.checked)}>
        Saya menyetujui <Link href="/syarat" target="_blank" className={link}>Syarat Layanan</Link> dan sudah membaca <Link href="/privasi" target="_blank" className={link}>Kebijakan Privasi</Link>.
      </Checkbox>
      <SubmitArea ready={!!onSubmit} status={form.status} label="Buat akun" pendingTitle="Pendaftaran belum dibuka">Kami sedang menyiapkan sistem akun. Data yang kamu isi di sini tidak dikirim atau disimpan.</SubmitArea>
    </form>
  );
}
