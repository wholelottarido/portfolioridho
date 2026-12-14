import type { ReactNode } from "react";

type SectionFrameProps = {
  id: string;
  title: string;
  /** Optional item count shown after the title, e.g. "Projects (6)". */
  count?: number;
  /** Optional short line under the title. */
  lead?: string;
  className?: string;
  children: ReactNode;
};

/** A section inside the frame with a centred, ruled heading. Children manage their own padding. */
export function SectionFrame({ id, title, count, lead, className = "", children }: SectionFrameProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-16 ${className}`}>
      <div className="section-heading">
        <h2 id={headingId} className="section-title">
          {title}
          {count !== undefined ? <span className="font-normal text-muted-foreground"> ({count})</span> : null}
        </h2>
        {lead ? <p className="mx-auto mt-1 max-w-[60ch] text-sm text-muted-foreground">{lead}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Hatched band that separates sections; its rules run the full width of the viewport. */
export function Band() {
  return <div aria-hidden="true" className="band bleed-y" />;
}
