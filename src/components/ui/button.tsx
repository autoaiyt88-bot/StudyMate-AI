import type { ComponentProps, ReactNode } from "react";
import { LoaderCircle, type LucideIcon } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "border border-control bg-card text-fg hover:bg-hover hover:border-brand",
  ghost: "text-fg-secondary hover:bg-hover hover:text-fg",
  danger: "bg-danger text-white hover:bg-danger-hover",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  /** Render sebagai elemen anak, misalnya <Link>. Tidak mendukung `loading`. */
  asChild?: boolean;
  loading?: boolean;
  children: ReactNode;
};

export function Button({ variant = "primary", asChild, loading = false, disabled, className, children, type, ...props }: ButtonProps) {
  const classes = cn(
    "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 text-body font-semibold",
    "transition duration-150 active:scale-[0.98] disabled:pointer-events-none",
    "disabled:border-transparent disabled:bg-hover disabled:text-fg-disabled",
    variants[variant],
    className,
  );
  if (asChild) return <Slot.Root className={classes} {...props}>{children}</Slot.Root>;
  return (
    <button
      type={type ?? "button"}
      className={cn(classes, loading && "disabled:bg-primary disabled:text-white", loading && variant !== "primary" && "disabled:bg-hover disabled:text-fg")}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
      {children}
    </button>
  );
}

export const PrimaryButton = (props: Omit<ButtonProps, "variant">) => <Button variant="primary" {...props} />;
export const SecondaryButton = (props: Omit<ButtonProps, "variant">) => <Button variant="secondary" {...props} />;

type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & { icon: LucideIcon; label: string };

export function IconButton({ icon: Icon, label, className, type, ...props }: IconButtonProps) {
  return (
    <button
      type={type ?? "button"}
      aria-label={label}
      className={cn(
        "inline-grid size-11 shrink-0 place-items-center rounded-control text-fg-secondary transition duration-150",
        "hover:bg-hover hover:text-fg active:scale-95 disabled:pointer-events-none disabled:text-fg-disabled aria-pressed:text-brand",
        className,
      )}
      {...props}
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
