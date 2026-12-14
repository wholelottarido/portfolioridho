"use client";

import { lazy, Suspense, useState, type ReactNode } from "react";
import { FilterTabs } from "@/components/sections/FilterTabs";
import { LIQUID_GLASS } from "@/lib/features";
import { useAfterLoadIdle } from "@/lib/use-after-load-idle";

export type FilterOption = { value: string; label: string; count: number };

type ProjectFilterProps = {
  options: FilterOption[];
  heading?: ReactNode;
  children: ReactNode;
};

// The glass control is a separate chunk, requested only when the flag is on.
// `LIQUID_GLASS` is a build-time constant, so when it is off this import is never reached.
const GlassFilterTabs = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassFilterTabs")) : null;

/**
 * Category filter. Rows are server-rendered children; the selected value is
 * written to `data-filter` and CSS in globals.css hides non-matching rows, so
 * with no JS every project stays visible.
 */
export function ProjectFilter({ options, heading, children }: ProjectFilterProps) {
  const [value, setValue] = useState("all");
  const glassReady = useAfterLoadIdle(GlassFilterTabs !== null);
  const selected = options.find((option) => option.value === value) ?? options[0];
  const tabs = {
    "aria-label": "Filter projects by category",
    options: options.map(({ value, label }) => ({ value, label })),
    value,
    onValueChange: setValue
  };

  return (
    <>
      <div className="grid-paper flex flex-col gap-4 border-b border-divider px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {heading}
        <div className="-mx-1 max-w-full overflow-x-auto px-1 py-1 [scrollbar-width:none]">
          {GlassFilterTabs && glassReady ? (
            <Suspense fallback={<FilterTabs {...tabs} />}>
              <GlassFilterTabs {...tabs} />
            </Suspense>
          ) : (
            <FilterTabs {...tabs} />
          )}
        </div>
      </div>
      <div data-filter={value}>{children}</div>
      <p className="sr-only" aria-live="polite">
        {`${selected.count} ${selected.count === 1 ? "project" : "projects"} shown`}
      </p>
      {selected.count === 0 ? <p className="px-6 py-6 text-sm text-muted-foreground">No projects in this category yet.</p> : null}
    </>
  );
}
