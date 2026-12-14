"use client";

import type { ReactNode } from "react";
import { GlassButton } from "@/components/liquid-glass/glass-button";

/** The real download link carries the glass (`asChild`); pull is off so a drag stays a link drag. */
export default function GlassResumeInner({ href, children }: { href: string; children: ReactNode }) {
  return (
    <GlassButton asChild size="lg" pull={false} tint={0.35}>
      <a href={href} download>
        {children}
      </a>
    </GlassButton>
  );
}
