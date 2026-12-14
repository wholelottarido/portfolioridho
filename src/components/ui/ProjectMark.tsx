/** Neutral typographic mark built from the project title; not a logo or screenshot. */
export function ProjectMark({ title, className = "" }: { title: string; className?: string }) {
  const words = title.replace(/&/g, " ").split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : title.slice(0, 2)).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-[4px] border border-border bg-surface font-mono text-xs font-medium tracking-wide text-muted-foreground ${className}`}
    >
      {initials}
    </span>
  );
}
