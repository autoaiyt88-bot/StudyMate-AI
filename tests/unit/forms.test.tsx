import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LoginForm, RegisterForm } from "@/features/auth/forms";
import { ageOn, registerSchema } from "@/lib/form-schemas";

afterEach(cleanup);
const today = "2026-12-25";
const base = { fullName: "Bagas", email: "bagas@contoh.com", password: "rahasia123", birthDate: "2000-01-01", educationLevel: "kuliah", acceptTerms: true };
const errorsOf = (patch: object) => registerSchema(today).safeParse({ ...base, ...patch }).error?.issues.map((i) => i.path[0]) ?? [];

describe("aturan usia", () => {
  it("menghitung usia tepat di hari ulang tahun", () => {
    expect(ageOn("2013-12-25", today)).toBe(13);
    expect(ageOn("2013-12-26", today)).toBe(12);
    expect(ageOn("2008-02-29", "2026-02-28")).toBe(17);
    expect(ageOn("2027-01-01", today)).toBeNull();
    expect(ageOn("2010-02-30", today)).toBeNull();
    expect(ageOn("", today)).toBeNull();
  });
  it("menolak di bawah 13, meminta wali untuk 13 sampai 17, membebaskan 18", () => {
    expect(errorsOf({ birthDate: "2013-12-26" })).toEqual(["birthDate"]);
    expect(errorsOf({ birthDate: "2013-12-25" })).toEqual(["guardianEmail"]);
    expect(errorsOf({ birthDate: "2008-12-26", guardianEmail: "Bagas@contoh.com " })).toEqual(["guardianEmail"]);
    expect(errorsOf({ birthDate: "2008-12-26", guardianEmail: "ibu@contoh.com" })).toEqual([]);
    expect(errorsOf({ birthDate: "2008-12-25" })).toEqual([]);
  });
  it("menolak isian tidak lengkap", () => {
    expect(errorsOf({ fullName: " ", email: "x", password: "pendek", educationLevel: "", acceptTerms: false }).sort()).toEqual(["acceptTerms", "educationLevel", "email", "fullName", "password"]);
  });
});

describe("formulir", () => {
  it("tanpa server: tombol nonaktif dan alasannya tertulis", () => {
    render(<LoginForm />);
    expect(screen.getByRole("button", { name: "Masuk" })).toHaveProperty("disabled", true);
    expect(screen.getByText("Login belum dibuka")).toBeTruthy();
  });
  it("menampilkan error, memfokuskan kolomnya, lalu mempertahankan isian saat server gagal", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    const submit = vi.fn().mockRejectedValueOnce(new Error("x"));
    render(<LoginForm onSubmit={submit} />);
    const email = screen.getByLabelText("Email");
    await userEvent.type(screen.getByLabelText("Kata sandi"), "rahasia123");
    await userEvent.click(screen.getByRole("button", { name: "Masuk" }));
    await waitFor(() => expect(document.activeElement).toBe(email));
    expect(submit).not.toHaveBeenCalled();
    await userEvent.type(email, "A@contoh.com");
    await userEvent.click(screen.getByRole("button", { name: "Masuk" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(submit).toHaveBeenCalledWith({ email: "a@contoh.com", password: "rahasia123" });
    expect(email).toHaveProperty("value", "A@contoh.com");
  });
  it("kolom wali muncul hanya untuk usia 13 sampai 17", () => {
    render(<RegisterForm />);
    const year = new Date().getFullYear();
    const birth = screen.getByLabelText("Tanggal lahir");
    fireEvent.change(birth, { target: { value: `${year - 15}-01-01` } });
    expect(screen.getByLabelText("Email orang tua atau wali")).toBeTruthy();
    fireEvent.change(birth, { target: { value: `${year - 10}-01-01` } });
    expect(screen.queryByLabelText("Email orang tua atau wali")).toBeNull();
    expect(screen.getByText("Kamu belum bisa mendaftar")).toBeTruthy();
  });
});
