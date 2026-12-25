"use client";

import { useState } from "react";
import { CircleCheck, CircleX, RotateCw } from "lucide-react";
import { cn } from "@/lib/cn";

const options = ["Ribosom", "Mitokondria", "Lisosom"];
const correct = "Mitokondria";

export function QuizDemo() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div>
      <p id="contoh-soal" className="font-medium">Organel mana yang menghasilkan sebagian besar energi (ATP) pada sel hewan?</p>
      <div role="group" aria-labelledby="contoh-soal" className="mt-3 grid gap-2">
        {options.map((option) => {
          const showRight = picked !== null && option === correct;
          const showWrong = picked === option && option !== correct;
          return (
            <button key={option} type="button" aria-pressed={picked === option} onClick={() => setPicked(option)}
              className={cn("flex min-h-11 items-center justify-between gap-2 rounded-control border border-control px-3 text-left text-body transition duration-150 hover:border-brand", showRight && "border-success", showWrong && "border-error")}>
              {option}
              {showRight && <CircleCheck aria-label="Benar" className="size-5 text-success" />}
              {showWrong && <CircleX aria-label="Salah" className="size-5 text-error" />}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-3 min-h-14 lg:min-h-10 text-label text-fg-secondary">
        {picked === null ? "Pilih satu jawaban untuk melihat pembahasannya."
          : `${picked === correct ? "Tepat." : "Belum tepat."} Mitokondria menjalankan respirasi aerob. Ribosom membuat protein, sedangkan lisosom mencerna zat sisa.`}
      </p>
    </div>
  );
}

export function FlashcardDemo() {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" onClick={() => setFlipped(!flipped)} className="flex min-h-48 w-full flex-col justify-between rounded-card border border-control bg-canvas p-5 text-left transition duration-150 hover:border-brand">
      <span className="text-label text-fg-muted">{flipped ? "Jawaban" : "Pertanyaan"}</span>
      <span key={String(flipped)} aria-live="polite" className={cn("animate-rise", flipped ? "text-body" : "font-heading text-cardtitle font-semibold")}>
        {flipped ? "Mitosis menghasilkan 2 sel yang identik. Meiosis menghasilkan 4 sel dengan separuh jumlah kromosom." : "Apa beda mitosis dan meiosis?"}
      </span>
      <span className="flex items-center gap-2 text-label font-medium text-brand"><RotateCw aria-hidden className="size-4" />{flipped ? "Lihat pertanyaan" : "Balik kartu"}</span>
    </button>
  );
}
