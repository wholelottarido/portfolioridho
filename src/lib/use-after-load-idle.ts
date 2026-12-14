"use client";

import { useEffect, useState } from "react";

/**
 * True once the page has loaded and the browser is idle. Glass surfaces mount only then,
 * so the lens shader compile (see src/lib/features.ts) does not delay first paint.
 */
export function useAfterLoadIdle(enabled: boolean) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      } else {
        timeoutId = window.setTimeout(() => setReady(true), 300);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [enabled]);

  return ready;
}
