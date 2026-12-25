"use client";

import { useState } from "react";
import { UserMessageBubble } from "@/components/ui/chat";
import { SegmentedControl } from "@/components/ui/choice";
import { cn } from "@/lib/cn";

const answers = {
  smp: { text: "Cahaya matahari terlihat putih, padahal isinya banyak warna. Saat masuk ke udara, warna biru paling mudah terpencar ke segala arah, sedangkan merah cenderung terus lurus. Jadi, ke mana pun kamu menengadah, cahaya biru itulah yang sampai ke matamu.", check: "Kalau Bumi tidak punya udara, langit siang akan berwarna apa?" },
  sma: { text: "Molekul udara jauh lebih kecil daripada panjang gelombang cahaya, sehingga terjadi hamburan Rayleigh. Cahaya biru (sekitar 450 nm) dihamburkan jauh lebih kuat daripada merah (sekitar 700 nm), lalu datang ke mata kita dari seluruh penjuru langit.", check: "Mengapa matahari terbenam justru tampak kemerahan?" },
  kuliah: { text: "Intensitas hamburan Rayleigh sebanding dengan 1/λ⁴. Untuk 450 nm dan 700 nm, rasionya (700/450)⁴ ≈ 5,9. Ungu dihamburkan lebih kuat lagi, tetapi langit tampak biru karena cahaya ungu dari matahari lebih lemah dan mata kita kurang peka terhadapnya.", check: "Mengapa awan tampak putih, padahal juga menghamburkan cahaya?" },
};
type Level = keyof typeof answers;
const levels: { value: Level; label: string }[] = [{ value: "smp", label: "SMP" }, { value: "sma", label: "SMA" }, { value: "kuliah", label: "Kuliah" }];

export function LevelDemo() {
  const [level, setLevel] = useState<Level>("smp");
  return (
    <figure className="rounded-modal border border-line bg-card p-4 shadow-raised sm:p-6">
      <figcaption className="mb-4 flex items-baseline justify-between gap-3 text-label">
        <span className="font-medium text-fg-secondary">Satu pertanyaan, tiga jenjang</span>
        <span className="text-fg-muted">Contoh buatan tim</span>
      </figcaption>
      <SegmentedControl label="Jenjang" value={level} onChange={setLevel} options={levels} />
      <div className="mt-5 grid gap-4">
        <UserMessageBubble content="Kenapa langit berwarna biru?" />
        {/* Semua jawaban ditumpuk di satu sel, jadi tingginya tetap saat jenjang diganti */}
        <div aria-live="polite" className="grid">
          {levels.map(({ value }) => (
            <div key={value} className={cn("col-start-1 row-start-1", value === level ? "animate-fade-in" : "invisible")}>
              <p className="text-base">{answers[value].text}</p>
              <p className="mt-4 border-l-2 border-brand pl-3 text-body text-fg-secondary"><span className="font-medium text-fg">Coba pikirkan:</span> {answers[value].check}</p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
