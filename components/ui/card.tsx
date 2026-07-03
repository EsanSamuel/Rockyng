import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-[2rem] border border-white/10 bg-white/80 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] backdrop-blur-xl text-slate-900 ${className}`}>
      {children}
    </div>
  );
}
