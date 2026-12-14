"use client";

import { useRef, type KeyboardEvent } from "react";

export type FilterTabsProps = {
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  "aria-label": string;
};

/** Plain CSS category control: radio group with roving tabindex, arrows, Home/End. */
export function FilterTabs({ options, value, onValueChange, ...aria }: FilterTabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = index;
    if (event.key in keys) next = (index + keys[event.key] + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    onValueChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={aria["aria-label"]} className="inline-flex gap-1 rounded-full bg-surface p-1">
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
            onClick={() => onValueChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-[0_0_0_1px_var(--border)]"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
