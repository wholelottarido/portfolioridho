"use client";

import { GlassBadge } from "@/components/liquid-glass/glass-badge";

/** Monochrome badge: dark glass on the light theme, light glass on the dark one. */
export default function GlassBadgeInner({ word, className }: { word: string; className: string }) {
  return <GlassBadge className={`bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 ${className}`}>{word}</GlassBadge>;
}
