import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/button";
import { AIMessageBubble, ChatInput } from "@/components/ui/chat";
import { ConfirmDialog } from "@/components/ui/dialog";
import { FileUploader } from "@/components/ui/file-uploader";
import { ToastProvider } from "@/components/ui/toast";
import { cn } from "@/lib/cn";
import { formatFileSize, formatRupiah, initials } from "@/lib/format";
import { validateFile } from "@/lib/files";

const pdf = new File(["%PDF-1.7 isi"], "bab1.pdf", { type: "application/pdf" });
const fake = new File(["MZ bukan pdf"], "palsu.pdf", { type: "application/pdf" });

beforeAll(() => { window.matchMedia = vi.fn().mockReturnValue({ matches: false }) as never; });
afterEach(cleanup);

describe("util", () => {
  it("memformat angka gaya Indonesia", () => {
    expect(formatRupiah(29000)).toBe("Rp29.000");
    expect(formatFileSize(1.5 * 1024 ** 2)).toBe("1,5 MB");
    expect(initials("Putri Ayu Lestari")).toBe("PL");
    expect(initials("  ")).toBe("");
  });
  it("ukuran teks tidak terhapus oleh warna teks", () => {
    expect(cn("text-body", "text-fg")).toBe("text-body text-fg");
  });
  it("memvalidasi isi berkas, bukan namanya", async () => {
    expect(await validateFile(pdf, ["pdf"], 1000)).toBeNull();
    expect(await validateFile(fake, ["pdf"], 1000)).toContain("bukan PDF");
    expect(await validateFile(pdf, ["pdf"], 5)).toContain("batasnya");
    expect(await validateFile(new File([], "a.pdf"), ["pdf"], 5)).toContain("kosong");
  });
});

describe("Button", () => {
  it("tidak bisa ditekan saat memuat", async () => {
    const click = vi.fn();
    render(<Button loading onClick={click}>Simpan</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Simpan" }));
    expect(click).not.toHaveBeenCalled();
  });
});

describe("ChatInput", () => {
  it("Enter mengirim, Shift+Enter baris baru, kosong ditolak", async () => {
    const send = vi.fn();
    render(<ChatInput onSend={send} maxLength={20} />);
    const box = screen.getByRole("textbox");
    await userEvent.type(box, "   {Enter}");
    expect(send).not.toHaveBeenCalled();
    await userEvent.clear(box);
    await userEvent.type(box, "satu{Shift>}{Enter}{/Shift}dua{Enter}");
    expect(send).toHaveBeenCalledExactlyOnceWith("satu\ndua");
    expect(box).toHaveProperty("value", "");
  });
  it("teks terlalu panjang tidak terkirim dan tidak hilang", async () => {
    const send = vi.fn();
    render(<ChatInput onSend={send} maxLength={5} />);
    await userEvent.type(screen.getByRole("textbox"), "terlalu{Enter}");
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toHaveProperty("value", "terlalu");
    expect(screen.getByText("Terlalu panjang 2 karakter")).toBeTruthy();
  });
});

describe("AIMessageBubble", () => {
  it("tidak merender HTML mentah, gambar, atau tautan javascript", () => {
    const { container } = render(<ToastProvider><AIMessageBubble content={'<script>alert(1)</script> ![x](https://jahat.test/a.png) [klik](javascript:alert(1))'} /></ToastProvider>);
    expect(container.querySelector("script, img")).toBeNull();
    expect(container.querySelector("a")?.getAttribute("href") ?? "").not.toContain("javascript");
  });
});

describe("FileUploader", () => {
  const setup = (onUpload: () => Promise<void>) => {
    render(<FileUploader label="Unggah materi" accept={["pdf"]} maxBytes={1000} onUpload={onUpload} />);
    return screen.getByLabelText("Unggah materi") as HTMLInputElement;
  };
  it("menolak berkas palsu tanpa mengunggah", async () => {
    const upload = vi.fn();
    await userEvent.upload(setup(upload), fake);
    expect((await screen.findByRole("alert")).textContent).toContain("bukan PDF");
    expect(upload).not.toHaveBeenCalled();
  });
  it("gagal lalu bisa dicoba lagi sampai berhasil", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    const upload = vi.fn().mockRejectedValueOnce(new Error("putus")).mockResolvedValueOnce(undefined);
    await userEvent.upload(setup(upload), pdf);
    await userEvent.click(await screen.findByRole("button", { name: "Coba lagi" }));
    expect(await screen.findByText("Berhasil diunggah")).toBeTruthy();
  });
});

describe("ConfirmDialog", () => {
  it("tetap terbuka dan memberi tahu bila gagal", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    const change = vi.fn();
    render(<ConfirmDialog open onOpenChange={change} title="Hapus?" consequence="Permanen." confirmLabel="Hapus" onConfirm={() => Promise.reject(new Error("x"))} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus" }));
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect(change).not.toHaveBeenCalled();
  });
});
