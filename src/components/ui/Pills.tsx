type PillsProps = {
  items: string[];
  label?: string;
  className?: string;
};

/** Technology labels as small rounded outlines; no logos or proficiency scores. */
export function Pills({ items, label, className = "" }: PillsProps) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="pill">
          {item}
        </li>
      ))}
    </ul>
  );
}
