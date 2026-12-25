"use client";

import { useId, type ReactNode } from "react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import { DropdownMenu, Select } from "radix-ui";
import { cn } from "@/lib/cn";
import { controlClass } from "./input";

const panel = "z-50 rounded-card border border-line bg-elevated p-1 shadow-raised animate-rise";
const row =
  "flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-control px-3 text-body outline-none " +
  "data-[highlighted]:bg-brand-soft data-[disabled]:pointer-events-none data-[disabled]:text-fg-disabled";

type DropdownProps = {
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
};

/** Pilihan tunggal di dalam formulir. */
export function Dropdown({ label, options, value, onChange, placeholder = "Pilih", disabled, error, className }: DropdownProps) {
  const id = useId();
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label id={`${id}-label`} htmlFor={id} className="text-label font-medium">{label}</label>
      <Select.Root value={value ?? ""} onValueChange={onChange} disabled={disabled}>
        <Select.Trigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-msg` : undefined}
          className={cn(controlClass, "flex items-center justify-between gap-2 text-left data-[placeholder]:text-fg-muted")}
        >
          <span className="truncate"><Select.Value placeholder={placeholder} /></span>
          <Select.Icon><ChevronDown aria-hidden className="size-4 text-fg-muted" /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content position="popper" sideOffset={6} className={cn(panel, "max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width)")}>
            <Select.Viewport>
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value} disabled={option.disabled} className={row}>
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="ml-auto"><Check aria-hidden className="size-4 text-brand" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
      {error && <p id={`${id}-msg`} className="text-label text-error">{error}</p>}
    </div>
  );
}

/** Menu aksi yang terbuka dari sebuah tombol. */
export function Menu({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={6} collisionPadding={12} className={cn(panel, "min-w-56")}>{children}</DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

type MenuItemProps = { icon?: LucideIcon; children: ReactNode; onSelect?: () => void; asChild?: boolean; danger?: boolean };

export function MenuItem({ icon: Icon, children, onSelect, asChild, danger }: MenuItemProps) {
  return (
    <DropdownMenu.Item asChild={asChild} onSelect={onSelect} className={cn(row, danger && "text-error")}>
      {asChild ? children : <>{Icon && <Icon aria-hidden className="size-4" />}{children}</>}
    </DropdownMenu.Item>
  );
}

export function MenuRadioGroup({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string; icon: LucideIcon }[] }) {
  return (
    <>
      <DropdownMenu.Label className="px-3 pb-1 pt-2 text-label text-fg-muted">{label}</DropdownMenu.Label>
      <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>
        {options.map(({ value: option, label: text, icon: Icon }) => (
          <DropdownMenu.RadioItem key={option} value={option} className={row}>
            <Icon aria-hidden className="size-4" />
            {text}
            <DropdownMenu.ItemIndicator className="ml-auto"><Check aria-hidden className="size-4 text-brand" /></DropdownMenu.ItemIndicator>
          </DropdownMenu.RadioItem>
        ))}
      </DropdownMenu.RadioGroup>
    </>
  );
}

export const MenuSeparator = () => <DropdownMenu.Separator className="my-1 h-px bg-line" />;
