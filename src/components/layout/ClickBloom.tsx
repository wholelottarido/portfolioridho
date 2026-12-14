"use client";

import { useEffect, useRef } from "react";

const POOL = 18;
const PER_PRESS = 3;

/**
 * On press, a few faint colour blots drift apart from the pointer and dissolve: blurred,
 * irregular shapes rather than a circle. Decorative: aria-hidden, no pointer events, skipped by
 * Liquid Glass snapshots (`data-glass-skip`) and off under reduced motion. The spans are a fixed
 * pool with their colour and shape in CSS; a press only starts Web Animations, so it causes no
 * DOM mutation that would make glass repaint.
 */
export function ClickBloom() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spans = Array.from(layer.current?.children ?? []) as HTMLElement[];
    let next = 0;

    const onDown = (event: PointerEvent) => {
      if (reduced.matches || !event.isPrimary || event.button > 0 || !spans.length) return;
      const base = Math.random() * Math.PI * 2;
      for (let i = 0; i < PER_PRESS; i++) {
        const span = spans[next];
        next = (next + 1) % spans.length;
        // Spread the blots around the press, each a little off its third of the circle.
        const angle = base + (i * Math.PI * 2) / PER_PRESS + (Math.random() - 0.5) * 1.2;
        const reach = 22 + Math.random() * 38;
        const x0 = event.clientX + Math.cos(angle) * 6;
        const y0 = event.clientY + Math.sin(angle) * 6;
        const x1 = event.clientX + Math.cos(angle) * reach;
        const y1 = event.clientY + Math.sin(angle) * reach;
        const spin = (Math.random() - 0.5) * 80;
        const peak = 0.22 + Math.random() * 0.12;
        span.getAnimations().forEach((a) => a.cancel());
        span.animate(
          [
            { transform: `translate(${x0}px, ${y0}px) rotate(0deg) scale(0.35)`, opacity: 0 },
            { transform: `translate(${(x0 + x1) / 2}px, ${(y0 + y1) / 2}px) rotate(${spin / 2}deg) scale(0.9)`, opacity: peak, offset: 0.3 },
            { transform: `translate(${x1}px, ${y1}px) rotate(${spin}deg) scale(1.35)`, opacity: 0 }
          ],
          { duration: 900 + Math.random() * 400, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" }
        );
      }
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
