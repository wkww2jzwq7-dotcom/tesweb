import type { ReactNode } from "react";

interface AccentButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
}

export function AccentButton({ href, children, variant = "solid", className = "" }: AccentButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
        variant === "solid"
          ? "bg-amber-400 text-slate-950 shadow-[0_20px_60px_rgba(251,191,36,0.16)] hover:bg-amber-300"
          : "border border-amber-400/20 bg-white/5 text-slate-100 hover:border-amber-300/40 hover:bg-white/10"
      } ${className}`}
    >
      {children}
    </a>
  );
}
