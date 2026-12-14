"use client";

import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import type { FilterTabsProps } from "@/components/sections/FilterTabs";

/**
 * Liquid Glass variant of the category control (on by default, see `src/lib/features.ts`).
 * GlassTabs provides the radiogroup, one tab stop and arrow keys; its WebGL lens
 * travels to the selection and it falls back to its CSS pill without WebGL2.
 */
export default function GlassFilterTabs({ options, value, onValueChange, ...aria }: FilterTabsProps) {
  return (
    <GlassTabs
      aria-label={aria["aria-label"]}
      value={value}
      onValueChange={onValueChange}
      options={options}
      size="lg"
      className="font-sans"
      highlightClassName="bg-white dark:bg-zinc-700"
    />
  );
}
