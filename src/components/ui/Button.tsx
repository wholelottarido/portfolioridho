import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  download?: boolean;
  ariaLabel?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function Button({
  href,
  children,
  variant = "primary",
  className,
  download,
  ariaLabel
}: ButtonProps) {
  const styles = {
    primary: "bg-accent text-white shadow-sm hover:bg-accent/90",
    secondary: "border border-slate-200 bg-white/80 text-slate-800 shadow-sm hover:border-slate-300 hover:bg-white",
    ghost: "text-slate-700 hover:bg-slate-100"
  }[variant];

  if (!href) {
    return <span className={cn(base, styles, className)}>{children}</span>;
  }

  const isExternal = /^https?:\/\//.test(href);
  const isMailOrFragment = href.startsWith("mailto:") || href.startsWith("#");

  if (isExternal || isMailOrFragment || download) {
    return (
      <a
        href={href}
        download={download}
        aria-label={ariaLabel}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        className="inline-flex"
      >
        <span className={cn(base, styles, className)}>{children}</span>
      </a>
    );
  }

  return (
    <a href={href} aria-label={ariaLabel} className="inline-flex">
      <span className={cn(base, styles, className)}>{children}</span>
    </a>
  );
}
