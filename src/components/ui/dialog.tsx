"use client";

import { useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { AlertDialog, Dialog } from "radix-ui";
import { cn } from "@/lib/cn";
import { Button, IconButton } from "./button";

const overlay = "fixed inset-0 z-40 bg-black/60 animate-fade-in";
const centered =
  "fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 " +
  "overflow-y-auto rounded-modal border border-line bg-card p-6 shadow-raised animate-modal";

/**
 * Dialog dibuka lewat state, bukan Radix Trigger, sehingga Radix tidak tahu ke mana
 * fokus harus kembali. Elemen terakhir yang aktif dicatat di sini.
 */
function useRestoreFocus() {
  const previous = useRef<HTMLElement | null>(null);
  return {
    onOpenAutoFocus: () => { previous.current = document.activeElement as HTMLElement | null; },
    onCloseAutoFocus: (event: Event) => {
      event.preventDefault();
      previous.current?.focus();
    },
  };
}

type PanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
};

function PanelHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <Dialog.Title className="text-cardtitle font-semibold">{title}</Dialog.Title>
        {description && <Dialog.Description className="mt-1 text-body text-fg-secondary">{description}</Dialog.Description>}
      </div>
      <Dialog.Close asChild><IconButton icon={X} label="Tutup" className="-mr-2 -mt-2" /></Dialog.Close>
    </div>
  );
}

export function Modal({ open, onOpenChange, title, description, children, footer }: PanelProps & { footer?: ReactNode }) {
  const focus = useRestoreFocus();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={overlay} />
        <Dialog.Content {...focus} className={centered} {...(description ? {} : { "aria-describedby": undefined })}>
          <PanelHeader title={title} description={description} />
          {children && <div className="mt-5">{children}</div>}
          {footer && <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Drawer({ open, onOpenChange, title, description, children, side = "left" }: PanelProps & { side?: "left" | "bottom" }) {
  const focus = useRestoreFocus();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={overlay} />
        <Dialog.Content
          {...focus}
          {...(description ? {} : { "aria-describedby": undefined })}
          className={cn(
            "fixed z-50 overflow-y-auto border-line bg-card p-5 shadow-raised",
            side === "left"
              ? "inset-y-0 left-0 w-[min(320px,85vw)] border-r animate-drawer-left"
              : "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-modal border-t pb-[max(20px,env(safe-area-inset-bottom))] animate-drawer-bottom",
          )}
        >
          <PanelHeader title={title} description={description} />
          <div className="mt-4">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Jelaskan akibatnya, termasuk apakah bisa dibatalkan. */
  consequence: string;
  confirmLabel: string;
  onConfirm: () => Promise<void> | void;
};

/** Untuk tindakan yang menghapus data. Klik di luar tidak menutup, agar tidak salah pencet. */
export function ConfirmDialog({ open, onOpenChange, title, consequence, confirmLabel, onConfirm }: ConfirmDialogProps) {
  const focus = useRestoreFocus();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const change = (next: boolean) => {
    if (busy) return;
    setFailed(false);
    onOpenChange(next);
  };
  const confirm = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AlertDialog.Root open={open} onOpenChange={change}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={overlay} />
        <AlertDialog.Content {...focus} className={cn(centered, "max-w-md")}>
          <AlertDialog.Title className="text-cardtitle font-semibold">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-body text-fg-secondary">{consequence}</AlertDialog.Description>
          {failed && <p role="alert" className="mt-3 text-body text-error">Belum berhasil. Periksa koneksi, lalu coba lagi.</p>}
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <AlertDialog.Cancel asChild><Button variant="secondary" disabled={busy}>Batal</Button></AlertDialog.Cancel>
            <Button variant="danger" loading={busy} onClick={confirm}>{confirmLabel}</Button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
