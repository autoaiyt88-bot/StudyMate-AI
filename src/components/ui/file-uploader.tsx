"use client";

import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { CircleAlert, CircleCheck, FileText, Upload } from "lucide-react";
import { cn } from "@/lib/cn";
import { acceptAttribute, acceptLabel, validateFile, type FileKind } from "@/lib/files";
import { formatFileSize } from "@/lib/format";
import { Button, SecondaryButton } from "./button";
import { ProgressBar } from "./progress";

type State =
  | { step: "idle"; error?: string }
  | { step: "uploading"; file: File; progress: number }
  | { step: "done"; file: File }
  | { step: "failed"; file: File };

type FileUploaderProps = {
  label: string;
  accept: FileKind[];
  maxBytes: number;
  /** Tolak promise-nya jika gagal. Hentikan pekerjaan saat `signal` dibatalkan. */
  onUpload: (file: File, options: { onProgress: (percent: number) => void; signal: AbortSignal }) => Promise<void>;
};

export function FileUploader({ label, accept, maxBytes, onUpload }: FileUploaderProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const controller = useRef<AbortController | null>(null);
  const [state, setState] = useState<State>({ step: "idle" });
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => controller.current?.abort(), []);

  const upload = async (file: File) => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    const update = (next: State) => { if (!current.signal.aborted) setState(next); };
    update({ step: "uploading", file, progress: 0 });
    try {
      await onUpload(file, { signal: current.signal, onProgress: (progress) => update({ step: "uploading", file, progress }) });
      update({ step: "done", file });
    } catch (error) {
      if (!current.signal.aborted) console.error(error);
      update({ step: "failed", file });
    }
  };

  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    if (files.length > 1) return setState({ step: "idle", error: "Unggah satu berkas saja dalam sekali proses." });
    const file = files[0];
    try {
      const error = await validateFile(file, accept, maxBytes);
      if (error) setState({ step: "idle", error });
      else await upload(file);
    } catch (error) {
      console.error(error);
      setState({ step: "idle", error: "Berkas tidak bisa dibaca. Coba pilih ulang." });
    }
  };

  const reset = () => {
    controller.current?.abort();
    setState({ step: "idle" });
  };

  const drop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    void pick(event.dataTransfer.files);
  };

  if (state.step !== "idle") {
    const { file, step } = state;
    return (
      <div className="rounded-card border border-line bg-card p-5">
        <div className="flex items-center gap-3">
          {step === "done" ? <CircleCheck aria-hidden className="size-6 shrink-0 text-success" />
            : step === "failed" ? <CircleAlert aria-hidden className="size-6 shrink-0 text-error" />
            : <FileText aria-hidden className="size-6 shrink-0 text-brand" />}
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{file.name}</p>
            <p role="status" className="text-label text-fg-secondary">
              {step === "done" ? "Berhasil diunggah" : step === "failed" ? "Gagal diunggah. Periksa koneksi internetmu." : formatFileSize(file.size)}
            </p>
          </div>
        </div>
        {step === "uploading" && <ProgressBar className="mt-4" label={state.progress < 100 ? "Mengunggah" : "Memproses"} value={state.progress} />}
        <div className="mt-4 flex flex-wrap gap-2">
          {step === "failed" && <SecondaryButton onClick={() => void upload(file)}>Coba lagi</SecondaryButton>}
          <Button variant="ghost" onClick={reset}>{step === "uploading" ? "Batalkan" : "Pilih berkas lain"}</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }}
        onDrop={drop}
        className={cn("flex flex-col items-center gap-1 rounded-card border border-dashed border-control bg-card px-5 py-8 text-center transition duration-150", dragging && "border-brand bg-brand-soft")}
      >
        <Upload aria-hidden strokeWidth={1.5} className="mb-1 size-7 text-brand" />
        <label htmlFor={id} className="font-medium">{label}</label>
        <p id={`${id}-hint`} className="text-label text-fg-secondary">{acceptLabel(accept)}, maksimal {formatFileSize(maxBytes)}</p>
        <input
          ref={inputRef} id={id} type="file" className="sr-only" tabIndex={-1}
          accept={acceptAttribute(accept)} aria-describedby={`${id}-hint`}
          onChange={(event) => { void pick(event.target.files); event.target.value = ""; }}
        />
        <SecondaryButton className="mt-3" onClick={() => inputRef.current?.click()}>Pilih berkas</SecondaryButton>
        <p className="mt-1 hidden text-label text-fg-muted lg:block">atau seret ke sini</p>
      </div>
      {state.error && (
        <p role="alert" className="mt-2 flex items-start gap-1.5 text-label text-error">
          <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />{state.error}
        </p>
      )}
    </div>
  );
}
