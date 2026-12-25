"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { Toast } from "radix-ui";
import { IconButton } from "./button";

type ToastTone = "success" | "error" | "info";
type ToastInput = { tone?: ToastTone; title: string; description?: string };

const icons = {
  success: <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-success" />,
  error: <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-error" />,
  info: <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />,
};

const ToastContext = createContext<((toast: ToastInput) => void) | null>(null);

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast harus dipakai di dalam ToastProvider");
  return show;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<(ToastInput & { id: number })[]>([]);
  const nextId = useRef(0);
  const show = useCallback((toast: ToastInput) => {
    const id = nextId.current++;
    setToasts((current) => [...current.slice(-2), { ...toast, id }]);
  }, []);
  return (
    <ToastContext value={show}>
      <Toast.Provider label="Notifikasi" swipeDirection="right">
        {children}
        {toasts.map(({ id, tone = "info", title, description }) => (
          <Toast.Root
            key={id}
            type={tone === "error" ? "foreground" : "background"}
            duration={tone === "error" ? 8000 : 5000}
            onOpenChange={(open) => { if (!open) setToasts((current) => current.filter((toast) => toast.id !== id)); }}
            className="flex items-start gap-3 rounded-card border border-line bg-elevated py-2 pl-4 pr-1 shadow-raised animate-rise"
          >
            <div className="flex flex-1 gap-3 py-2">
              {icons[tone]}
              <div>
                <Toast.Title className="text-body font-semibold">{title}</Toast.Title>
                {description && <Toast.Description className="text-label text-fg-secondary">{description}</Toast.Description>}
              </div>
            </div>
            <Toast.Close asChild><IconButton icon={X} label="Tutup notifikasi" /></Toast.Close>
          </Toast.Root>
        ))}
        <Toast.Viewport
          label="Notifikasi ({hotkey})"
          className="fixed inset-x-4 bottom-20 z-[60] flex flex-col gap-2 md:bottom-6 md:left-auto md:right-6 md:w-96"
        />
      </Toast.Provider>
    </ToastContext>
  );
}
