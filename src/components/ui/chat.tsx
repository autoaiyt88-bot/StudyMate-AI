"use client";

import { useState, type KeyboardEvent } from "react";
import Markdown, { type Components } from "react-markdown";
import { ArrowUp, Check, Copy, RotateCcw, Square, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, IconButton } from "./button";
import { useToast } from "./toast";

// HTML mentah dari AI tidak dirender oleh react-markdown. Gambar dibuang, karena alamat
// gambar dari luar bisa dipakai membocorkan isi percakapan.
const markdown: Components = {
  p: ({ children }) => <p className="my-3 first:mt-0 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="my-3 list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="my-3 list-decimal space-y-1 pl-5">{children}</ol>,
  h1: ({ children }) => <h3 className="mb-2 mt-5 text-cardtitle font-semibold first:mt-0">{children}</h3>,
  h2: ({ children }) => <h3 className="mb-2 mt-5 text-cardtitle font-semibold first:mt-0">{children}</h3>,
  h3: ({ children }) => <h4 className="mb-1 mt-4 font-semibold first:mt-0">{children}</h4>,
  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-brand underline underline-offset-2">{children}</a>,
  pre: ({ children }) => <pre tabIndex={0} className="my-3 overflow-x-auto rounded-control border border-line bg-canvas p-3 text-sm">{children}</pre>,
  code: ({ children }) => <code className="font-mono text-[0.9em]">{children}</code>,
  blockquote: ({ children }) => <blockquote className="my-3 border-l-2 border-brand pl-3 text-fg-secondary">{children}</blockquote>,
};

type Feedback = 1 | -1 | null;
type AIMessageBubbleProps = {
  content: string;
  status?: "streaming" | "complete" | "failed";
  feedback?: Feedback;
  onRegenerate?: () => void;
  onFeedback?: (feedback: Feedback) => void;
};

export function AIMessageBubble({ content, status = "complete", feedback = null, onRegenerate, onFeedback }: AIMessageBubbleProps) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ tone: "error", title: "Tidak bisa menyalin", description: "Pilih teksnya, lalu salin secara manual." });
    }
  };
  return (
    <article aria-label="Jawaban StudyMate" aria-busy={status === "streaming"} className="max-w-[72ch] text-base">
      {content && <Markdown components={markdown} disallowedElements={["img"]}>{content}</Markdown>}
      {status === "streaming" && (
        <p role="status" className={cn("flex items-center gap-1.5 text-label text-fg-muted", content && "mt-2")}>
          {[0, 200, 400].map((delay) => <span key={delay} aria-hidden className="size-1.5 rounded-full bg-brand animate-shimmer" style={{ animationDelay: `${delay}ms` }} />)}
          <span className="ml-1">Sedang menulis</span>
        </p>
      )}
      {status === "failed" && (
        <div role="alert" className="mt-2 rounded-card border border-error p-4">
          <p className="font-medium">Jawaban belum selesai</p>
          <p className="text-body text-fg-secondary">Koneksi ke tutor terputus. Pertanyaanmu masih tersimpan.</p>
          {onRegenerate && <Button variant="secondary" className="mt-3" onClick={onRegenerate}>Coba lagi</Button>}
        </div>
      )}
      {status === "complete" && (
        <div className="-ml-3 mt-1 flex">
          <IconButton icon={copied ? Check : Copy} label={copied ? "Tersalin" : "Salin jawaban"} onClick={copy} />
          {onRegenerate && <IconButton icon={RotateCcw} label="Buat ulang jawaban" onClick={onRegenerate} />}
          {onFeedback && (
            <>
              <IconButton icon={ThumbsUp} label="Jawaban membantu" aria-pressed={feedback === 1} onClick={() => onFeedback(feedback === 1 ? null : 1)} />
              <IconButton icon={ThumbsDown} label="Jawaban kurang membantu" aria-pressed={feedback === -1} onClick={() => onFeedback(feedback === -1 ? null : -1)} />
            </>
          )}
        </div>
      )}
    </article>
  );
}

export function UserMessageBubble({ content }: { content: string }) {
  return (
    <article aria-label="Pertanyaanmu" className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-card bg-brand-soft px-4 py-2.5 text-base">{content}</article>
  );
}

type ChatInputProps = { onSend: (message: string) => void; onStop?: () => void; streaming?: boolean; disabled?: boolean; maxLength?: number; placeholder?: string };

export function ChatInput({ onSend, onStop, streaming = false, disabled = false, maxLength = 4000, placeholder = "Tanyakan apa saja soal pelajaranmu" }: ChatInputProps) {
  const [value, setValue] = useState("");
  const tooLong = value.length > maxLength;
  const canSend = value.trim().length > 0 && !tooLong && !streaming && !disabled;
  const send = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
  };
  const onKeyDown = (event: KeyboardEvent) => {
    // Di layar sentuh, Enter membuat baris baru; kirim lewat tombol.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || matchMedia("(pointer: coarse)").matches) return;
    event.preventDefault();
    send();
  };
  return (
    <form onSubmit={(event) => { event.preventDefault(); send(); }}>
      <div className="flex items-end gap-2 rounded-card border border-control bg-card p-1.5 transition duration-150 focus-within:border-brand">
        <textarea
          aria-label="Pertanyaan" rows={1} value={value} disabled={disabled} placeholder={placeholder}
          aria-invalid={tooLong || undefined}
          onChange={(event) => setValue(event.target.value)} onKeyDown={onKeyDown}
          className="field-sizing-content max-h-40 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-base outline-none placeholder:text-fg-muted disabled:text-fg-disabled"
        />
        {streaming && onStop
          ? <IconButton icon={Square} label="Hentikan jawaban" onClick={onStop} className="bg-hover text-fg" />
          : <IconButton type="submit" icon={ArrowUp} label="Kirim" disabled={!canSend} className="bg-primary text-white hover:bg-primary-hover hover:text-white disabled:bg-hover" />}
      </div>
      {value.length > maxLength * 0.9 && (
        <p role="status" className={cn("mt-1 text-label tabular-nums", tooLong ? "text-error" : "text-fg-muted")}>
          {tooLong ? `Terlalu panjang ${value.length - maxLength} karakter` : `Sisa ${maxLength - value.length} karakter`}
        </p>
      )}
    </form>
  );
}
