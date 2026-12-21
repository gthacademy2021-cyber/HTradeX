"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  gold: "bg-gradient-to-b from-[#e3c25a] to-[#c9a232] text-[#0b0f19] font-semibold shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_8px_24px_-10px_rgba(212,175,55,0.7)] hover:brightness-110",
  outline: "border border-white/10 bg-white/[0.02] text-text hover:border-gold/40 hover:text-gold-soft",
  ghost: "text-muted hover:text-text hover:bg-white/[0.04]",
  danger: "border border-danger/30 text-danger hover:bg-danger/10",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px] rounded-[12px]",
  md: "h-10 px-4 text-sm rounded-[14px]",
  lg: "h-12 px-6 text-[15px] rounded-[16px]",
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  pending?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "outline", size = "md", pending, disabled, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || pending}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[filter,background,border-color,color,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {pending ? <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" /> : null}
      {children}
    </button>
  );
});
