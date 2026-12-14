"use client";

import { lazy, Suspense, type ReactNode } from "react";
import { Download } from "lucide-react";
import { LIQUID_GLASS } from "@/lib/features";
import { useAfterLoadIdle } from "@/lib/use-after-load-idle";

// Separate chunks, requested only when glass is on and the page is idle.
const GlassMonogramInner = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassMonogramInner")) : null;
const GlassResumeInner = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassResumeInner")) : null;

function Deferred({ glass, fallback }: { glass: ReactNode; fallback: ReactNode }) {
  const ready = useAfterLoadIdle(LIQUID_GLASS);
  if (!LIQUID_GLASS || !ready) return <>{fallback}</>;
  return <Suspense fallback={fallback}>{glass}</Suspense>;
}

const monogramText = (
  <span className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
    rd<span className="text-muted-foreground">.</span>
  </span>
);

/** Banner centre: a clear glass lens over the dial, so its rings and ticks bend at the rim. Decorative. */
export function BannerMonogram() {
  return (
    <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <Deferred
        fallback={<span className="flex size-26 items-center justify-center rounded-full sm:size-36">{monogramText}</span>}
        glass={GlassMonogramInner ? <GlassMonogramInner>{monogramText}</GlassMonogramInner> : null}
      />
    </span>
  );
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
