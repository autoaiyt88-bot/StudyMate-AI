"use client";

import { useId, useState, type ComponentProps, type FormEvent } from "react";
import { CircleAlert, Eye, EyeOff, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconButton } from "./button";

export const controlClass =
  "min-h-11 w-full rounded-control border border-control bg-card px-3 text-base text-fg transition duration-150 " +
  "placeholder:text-fg-muted hover:border-brand disabled:cursor-not-allowed disabled:border-line disabled:text-fg-disabled " +
  "aria-invalid:border-error";

type InputFieldProps = Omit<ComponentProps<"input">, "id"> & { label: string; hint?: string; error?: string };

export function InputField({ label, hint, error, type = "text", className, required, ...props }: InputFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const messageId = error || hint ? `${id}-msg` : undefined;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-label font-medium">
        {label}
        {!required && <span className="font-normal text-fg-muted"> (opsional)</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className={cn(controlClass, isPassword && "pr-12")}
          {...props}
        />
        {isPassword && (
          <IconButton
            className="absolute right-0 top-0"
            icon={visible ? EyeOff : Eye}
            label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            onClick={() => setVisible(!visible)}
          />
        )}
      </div>
      {messageId && (
        <p id={messageId} className={cn("flex items-start gap-1.5 text-label", error ? "text-error" : "text-fg-muted")}>
          {error && <CircleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" />}
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

type SearchBarProps = { label: string; placeholder?: string; defaultValue?: string; onSearch: (query: string) => void; className?: string };

export function SearchBar({ label, placeholder = "Cari", defaultValue = "", onSearch, className }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(value.trim());
  };
  return (
    <form role="search" onSubmit={submit} className={cn("relative w-full", className)}>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
      <input
        aria-label={label}
        enterKeyHint="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={cn(controlClass, "pl-9 pr-11")}
      />
      {value && (
        <IconButton className="absolute right-0 top-0" icon={X} label="Hapus pencarian" onClick={() => { setValue(""); onSearch(""); }} />
      )}
    </form>
  );
}
