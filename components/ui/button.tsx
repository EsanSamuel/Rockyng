import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm";
  href?: string;
  className?: string;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href"> & AnchorHTMLAttributes<HTMLAnchorElement>;

const variantStyles: Record<string, string> = {
  primary: "bg-orange-500 text-white shadow-[0_25px_60px_-40px_rgba(249,115,22,0.75)] hover:bg-orange-400 focus-visible:ring-orange-300",
  // Use a darker secondary background with white text for better contrast on dark layouts
  secondary: "bg-slate-700 text-white ring-1 ring-white/10 hover:bg-slate-600",
  ghost: "bg-transparent text-white hover:bg-white/10",
};

const sizeStyles: Record<string, string> = {
  default: "h-12 px-6 text-sm",
  sm: "h-10 px-4 text-sm",
};

export function Button({ variant = "primary", size = "default", href, className = "", children, ...props }: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-300",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return href ? (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
