"use client";

import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-out will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.98]";

  const variants = {
    primary:
      "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 shadow-[0_10px_30px_rgba(0,0,0,0.28),0_0_0_1px_rgba(24,220,164,0.18)] hover:border-emerald-400/55 hover:bg-emerald-400/15 hover:shadow-[0_14px_36px_rgba(0,0,0,0.34),0_0_0_1px_rgba(24,220,164,0.24)]",
    secondary:
      "border-white/10 bg-white/[0.03] text-zinc-100 shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_12px_30px_rgba(0,0,0,0.28)]",
    ghost:
      "border-transparent bg-transparent px-0 py-0 text-zinc-300 shadow-none hover:text-white",
  };

  return (
    <button
      type="button"
      className={[baseClasses, variants[variant], className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
