import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type LinkTileProps = {
  href: string;
  icon: ReactNode;
  name: string;
  detail: string;
  download?: boolean;
};

/** A full-cell link: icon tile, name and handle. Off-site links open in a new tab and say so. */
export function LinkTile({ href, icon, name, detail, download }: LinkTileProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      download={download || undefined}
      className="group flex min-h-16 items-center gap-3 px-4 py-3 transition-colors hover:bg-surface focus-visible:-outline-offset-2 sm:px-6"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="tile size-10 rounded-xl">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{name}</span>
        <span className="meta block truncate">{detail}</span>
      </span>
      <ArrowUpRight
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
      />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      {download ? <span className="sr-only"> (PDF download)</span> : null}
    </a>
  );
}
