import { z } from "zod";

export const MIN_AGE = 13;
export const ADULT_AGE = 18;

/** Usia pada tanggal `today`; keduanya berformat YYYY-MM-DD. Null jika tanggalnya tidak masuk akal. */
export function ageOn(birthDate: string, today: string): number | null {
  if (!z.iso.date().safeParse(birthDate).success || birthDate > today) return null;
  const age = Number(today.slice(0, 4)) - Number(birthDate.slice(0, 4)) - (today.slice(5) < birthDate.slice(5) ? 1 : 0);
  return age <= 120 ? age : null;
}

export const todayInJakarta = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const email = z.string().trim().toLowerCase().pipe(z.email("Tulis email lengkap, misalnya nama@contoh.com."));

export const loginSchema = z.object({ email, password: z.string().min(1, "Isi kata sandimu.") });
export const forgotSchema = z.object({ email });
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Isi namamu.").max(80, "Maksimal 80 karakter."),
  email,
  message: z.string().trim().min(10, "Tulis pesan minimal 10 karakter.").max(4000, "Maksimal 4.000 karakter."),
});

export const registerSchema = (today: string) => z.object({
  fullName: z.string().trim().min(1, "Isi namamu.").max(80, "Maksimal 80 karakter."),
  email,
  password: z.string().min(8, "Minimal 8 karakter.").max(72, "Maksimal 72 karakter."),
  birthDate: z.string(),
  educationLevel: z.enum(["smp", "sma_smk", "kuliah", "umum"], "Pilih jenjangmu."),
  guardianEmail: z.string().trim().toLowerCase().optional(),
  acceptTerms: z.literal(true, "Kamu perlu menyetujui ini untuk mendaftar."),
}).superRefine((value, ctx) => {
  const age = ageOn(value.birthDate, today);
  if (age === null) return ctx.addIssue({ code: "custom", path: ["birthDate"], message: "Isi tanggal lahir yang benar." });
  if (age < MIN_AGE) return ctx.addIssue({ code: "custom", path: ["birthDate"], message: `Usia minimal ${MIN_AGE} tahun.` });
  if (age >= ADULT_AGE) return;
  if (!z.email().safeParse(value.guardianEmail).success) ctx.addIssue({ code: "custom", path: ["guardianEmail"], message: "Isi email orang tua atau walimu." });
  else if (value.guardianEmail === value.email) ctx.addIssue({ code: "custom", path: ["guardianEmail"], message: "Gunakan email yang berbeda dari emailmu." });
});

export type RegisterInput = z.infer<ReturnType<typeof registerSchema>>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotInput = z.infer<typeof forgotSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
