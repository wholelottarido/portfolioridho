import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Text link that opens off-site links in a new tab and says so to screen readers. */
export function ExternalLink({ href, children, className = "" }: ExternalLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`link inline-flex items-center gap-1 ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? (
        <>
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  );
}
