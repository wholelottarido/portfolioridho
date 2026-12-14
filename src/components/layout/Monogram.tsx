/** Original typographic mark: initials set in mono inside a ruled square. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-8 shrink-0 items-center justify-center border border-foreground font-mono text-[0.8125rem] font-semibold leading-none tracking-tight ${className}`}
    >
      rd<span className="text-muted-foreground">.</span>
    </span>
  );
}
