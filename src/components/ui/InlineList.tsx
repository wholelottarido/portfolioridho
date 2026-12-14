type InlineListProps = {
  items: string[];
  label?: string;
  className?: string;
};

/** Plain-text technical labels separated by slashes; no pills or scores. */
export function InlineList({ items, label, className = "" }: InlineListProps) {
  return (
    <ul aria-label={label} className={`meta flex flex-wrap gap-x-2 gap-y-0.5 ${className}`}>
      {items.map((item, index) => (
        <li key={item} className="flex gap-2">
          {index > 0 ? <span aria-hidden="true" className="text-border">/</span> : null}
          {item}
        </li>
      ))}
    </ul>
  );
}
