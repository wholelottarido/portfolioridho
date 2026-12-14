"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { Search } from "lucide-react";
import { LIQUID_GLASS } from "@/lib/features";
import { useAfterLoadIdle } from "@/lib/use-after-load-idle";

const GlassSearchInner = LIQUID_GLASS ? lazy(() => import("@/components/sections/GlassSearchInner")) : null;

/**
 * Site search strip under the banner. The glass field mounts after load + idle, or at once when
 * the placeholder is pressed. Without JavaScript (or with glass off) the strip is not shown.
 */
export function SiteSearch() {
  const [hydrated, setHydrated] = useState(false);
  const [now, setNow] = useState(false);
  const idle = useAfterLoadIdle(GlassSearchInner !== null);
  useEffect(() => setHydrated(true), []);

  if (!GlassSearchInner) return null;

  const placeholder = (
    <button
      type="button"
      onClick={() => setNow(true)}
      className="flex h-12 w-full max-w-lg items-center gap-2.5 rounded-[24px] border border-border bg-background/80 pl-4 text-left text-base text-muted-foreground shadow-sm"
    >
      <Search size={18} strokeWidth={1.75} aria-hidden="true" />
      Search projects, experience, skills…
    </button>
  );

  return (
    <div className="grid-paper bleed-t relative z-30 flex justify-center px-4 py-4 sm:px-6" hidden={!hydrated}>
      {idle || now ? (
        <Suspense fallback={placeholder}>
          <GlassSearchInner focusOnMount={now} />
        </Suspense>
      ) : (
        placeholder
      )}
    </div>
  );
}
