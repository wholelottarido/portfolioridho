"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type FilterOption = { value: string; label: string; count: number };

type ProjectFilterProps = {
  options: FilterOption[];
  heading: ReactNode;
  children: ReactNode;
};

/**
 * Category filter as a radio group (roving tabindex, arrow keys).
 * Rows are server-rendered children; the selected value is written to
 * `data-filter`, and CSS in globals.css hides non-matching rows. With no JS,
 * every project stays visible.
 */
export function ProjectFilter({ options, heading, children }: ProjectFilterProps) {
  const [value, setValue] = useState("all");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = options.find((option) => option.value === value) ?? options[0];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = index;
    if (event.key in keys) next = (index + keys[event.key] + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    setValue(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        {heading}
        <div role="radiogroup" aria-label="Filter projects by category" className="-mx-1 flex flex-wrap gap-1">
          {options.map((option, index) => {
            const checked = option.value === value;
            return (
              <button
                key={option.value}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => setValue(option.value)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="inline-flex h-9 items-center rounded-full border border-transparent px-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-checked:border-border aria-checked:bg-surface aria-checked:text-foreground"
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
      <div data-filter={value}>{children}</div>
      <p className="sr-only" aria-live="polite">
        {`${selected.count} ${selected.count === 1 ? "project" : "projects"} shown`}
      </p>
      {selected.count === 0 ? <p className="py-6 text-sm text-muted-foreground">No projects in this category yet.</p> : null}
    </>
  );
}
