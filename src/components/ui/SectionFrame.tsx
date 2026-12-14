import type { ReactNode } from "react";

type SectionFrameProps = {
  id: string;
  title: string;
  /** Optional short line under the title. */
  lead?: string;
  children: ReactNode;
};

/** A ruled section inside the reading frame with an accessible heading. */
export function SectionFrame({ id, title, lead, children }: SectionFrameProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="section scroll-mt-16">
      <div className="mb-6">
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {lead ? <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-muted-foreground">{lead}</p> : null}
      </div>
      {children}
    </section>
  );
}
