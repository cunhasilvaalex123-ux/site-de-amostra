import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "stake" | "ghost" | "outline" | "danger" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-[var(--ease-field)] hover:-translate-y-px active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-page hover:bg-ink-soft",
  stake: "bg-stake text-ink hover:bg-[#ff6347]",
  ghost: "text-ink hover:bg-paper",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-card",
  danger: "bg-danger text-white hover:bg-[#962019]",
  light: "bg-page text-ink hover:bg-white",
};
const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-5 text-[0.95rem]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button data-slot="button" className={buttonClass(variant, size, className)} {...props} />;
}
