"use client";

import { useState, type ReactNode } from "react";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

export type FilterOption = { value: string; label: string; count: number };

type ProjectFilterProps = {
  options: FilterOption[];
  heading: ReactNode;
  children: ReactNode;
};

/**
 * Category filter. GlassTabs (Liquid Glass UI) provides the radiogroup: one tab
 * stop, arrow keys, and a WebGL lens that travels to the selection; without
 * WebGL2 or with reduced motion it keeps its plain CSS pill. Rows are
 * server-rendered children; the selected value is written to `data-filter`
 * and CSS in globals.css hides non-matching rows, so with no JS every project
 * stays visible.
 */
export function ProjectFilter({ options, heading, children }: ProjectFilterProps) {
  const [value, setValue] = useState("all");
  const selected = options.find((option) => option.value === value) ?? options[0];

  return (
    <>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        {heading}
        <div className="-mx-1 max-w-full overflow-x-auto px-1 py-1 [scrollbar-width:none]">
          <GlassTabs
            aria-label="Filter projects by category"
            value={value}
            onValueChange={setValue}
            options={options.map((option) => ({ value: option.value, label: option.label }))}
            size="lg"
            className="font-sans"
            highlightClassName="bg-white dark:bg-zinc-700"
          />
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
