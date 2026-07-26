import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border border-white/10 bg-[color:var(--surface)]/85 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.42)] backdrop-blur-[16px] before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_46%)] ${className}`.trim()}
    >
      {children}
    </div>
  );
}
