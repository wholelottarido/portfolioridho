"use client";

import type { ReactNode } from "react";
import { GlassCard } from "@/components/liquid-glass/glass-card";

/**
 * Clear lens: no frost and a light tint so the dial lines stay visible and bend at the rim.
 * The banner never moves behind it, so the backdrop is captured once (no `live`).
 */
export default function GlassMonogramInner({ children }: { children: ReactNode }) {
  return (
    <GlassCard
      blur={0}
      tint={0.12}
      optics={{ refraction: 1.6, bendDepth: 0.9, bendCurve: 6, magnify: 0.12 }}
      className="flex size-26 items-center justify-center rounded-full sm:size-36"
    >
      {children}
    </GlassCard>
  );
}
