"use client";

import { useId } from "react";
import { PrimaryButton } from "@/components/ui/button";
import { Notice } from "@/components/ui/choice";
import { controlClass, InputField } from "@/components/ui/input";
import { contactSchema, type ContactInput } from "@/lib/form-schemas";
import { cn } from "@/lib/cn";
import { useForm } from "@/lib/use-form";

export function ContactForm({ onSubmit }: { onSubmit?: (value: ContactInput) => Promise<void> }) {
  const id = useId();
  const { values, errors, status, set, submit } = useForm({ name: "", email: "", message: "" }, () => contactSchema, onSubmit);
  if (status === "sent") return <p role="status" className="text-base">Pesanmu sudah kami terima. Balasannya akan dikirim ke {values.email}.</p>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <InputField label="Nama" required autoComplete="name" value={values.name} error={errors.name} onChange={(e) => set("name", e.target.value)} />
      <InputField label="Email" type="email" required autoComplete="email" value={values.email} error={errors.email} onChange={(e) => set("email", e.target.value)} />
      <div className="grid gap-1.5">
        <label htmlFor={id} className="text-label font-medium">Pesan</label>
        <textarea id={id} rows={6} required value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? `${id}-msg` : undefined} className={cn(controlClass, "py-2.5")} />
        {errors.message && <p id={`${id}-msg`} className="text-label text-error">{errors.message}</p>}
      </div>
      {status === "failed" && <p role="alert" className="text-error">Pesan belum terkirim. Tulisanmu masih ada, coba kirim lagi.</p>}
      {!onSubmit && <Notice title="Formulir belum aktif">Pengiriman pesan dibuka bersamaan dengan sistem akun.</Notice>}
      <PrimaryButton type="submit" loading={status === "submitting"} disabled={!onSubmit} className="justify-self-start">Kirim pesan</PrimaryButton>
    </form>
  );
}
