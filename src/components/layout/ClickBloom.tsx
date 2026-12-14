"use client";

import { useEffect, useRef } from "react";

const POOL = 4;

/**
 * A soft gradient that spreads from the pointer when the page is pressed or clicked.
 * Decorative: aria-hidden, no pointer events, skipped by Liquid Glass snapshots
 * (`data-glass-skip`) and off under reduced motion. A fixed pool of spans is animated with
 * the Web Animations API, so a click causes no DOM mutation that would make glass repaint.
 */
export function ClickBloom() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spans = Array.from(layer.current?.children ?? []) as HTMLElement[];
    let next = 0;

    const onDown = (event: PointerEvent) => {
      if (reduced.matches || !event.isPrimary || event.button > 0) return;
      const span = spans[next];
      next = (next + 1) % spans.length;
      if (!span) return;
      const at = `translate(${event.clientX}px, ${event.clientY}px)`;
      span.getAnimations().forEach((a) => a.cancel());
      span.animate(
        [
          { transform: `${at} scale(0.08)`, opacity: 1 },
          { transform: `${at} scale(0.7)`, opacity: 0.9, offset: 0.4 },
          { transform: `${at} scale(1.1)`, opacity: 0 }
        ],
        { duration: 800, easing: "cubic-bezier(0.25, 0.6, 0.3, 1)" }
      );
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div ref={layer} aria-hidden="true" data-glass-skip="" className="click-bloom">
      {Array.from({ length: POOL }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
