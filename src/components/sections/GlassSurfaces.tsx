"use client";

import { lazy, Suspense, type ReactNode } from "react";
import { Download } from "lucide-react";
import { LIQUID_GLASS } from "@/lib/features";
import { useAfterLoadIdle } from "@/lib/use-after-load-idle";

// Separate chunks, requested only when glass is on and the page is idle.
const GlassResumeInner = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassResumeInner")) : null;
const GlassBadgeInner = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassBadgeInner")) : null;

function Deferred({ glass, fallback }: { glass: ReactNode; fallback: ReactNode }) {
  const ready = useAfterLoadIdle(LIQUID_GLASS);
  if (!LIQUID_GLASS || !ready) return <>{fallback}</>;
  return <Suspense fallback={fallback}>{glass}</Suspense>;
}

/** Résumé download as a clear glass button over the dotted panel. A normal pill until glass mounts. */
export function ResumeButton({ href }: { href: string }) {
  const label = (
    <>
      <Download size={16} strokeWidth={1.75} aria-hidden="true" />
      Resume
      <span className="sr-only"> (PDF download)</span>
    </>
  );
  return (
    <Deferred
      fallback={
        <a
          href={href}
          download
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold shadow-sm transition-colors hover:bg-surface"
        >
          {label}
        </a>
      }
      glass={GlassResumeInner ? <GlassResumeInner href={href}>{label}</GlassResumeInner> : null}
    />
  );
}

/**
 * One short word as a Liquid Glass badge (text flows through the lens; still under reduced motion).
 * Upstream: one badge per view, never for status that must be read at a glance, so the page uses
 * two, far apart, and the same fact is always also written in plain text nearby.
 * `className` positions it; its positioned parent's hover speeds the flow up.
 */
export function WordBadge({ word, className = "" }: { word: string; className?: string }) {
  return (
    <Deferred
      fallback={
        <span
          className={`inline-flex h-[22px] w-16 items-center justify-center rounded-full bg-foreground text-xs font-semibold leading-none text-background ${className}`}
        >
          {word}
        </span>
      }
      glass={GlassBadgeInner ? <GlassBadgeInner word={word} className={className} /> : null}
    />
  );
}
