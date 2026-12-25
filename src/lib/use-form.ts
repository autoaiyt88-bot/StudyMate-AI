"use client";

import { useState, type FormEvent } from "react";
import type { ZodType } from "zod";

/** Validasi saat dikirim, lalu error hilang begitu kolomnya diperbaiki. Isian tidak dihapus saat gagal. */
export function useForm<Values extends Record<string, unknown>, Output>(initial: Values, schema: () => ZodType<Output>, onSubmit?: (value: Output) => Promise<void>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "failed" | "sent">("idle");

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    if (!onSubmit || status === "submitting") return;
    const result = schema().safeParse(values);
    if (!result.success) {
      const next: Partial<Record<keyof Values, string>> = {};
      for (const issue of result.error.issues) next[issue.path[0] as keyof Values] ??= issue.message;
      setErrors(next);
      requestAnimationFrame(() => element.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setStatus("submitting");
    try {
      await onSubmit(result.data);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return { values, errors, status, set, submit };
}
