"use client";

import type { KeyboardEvent, ReactNode } from "react";

/**
 * Keyboard support for the Tech Stack logo grid: one tab stop, arrow keys move between
 * logos (Up/Down by visual row), Home/End jump to the ends. The cells themselves are
 * server-rendered children, so the icon paths stay out of the client bundle.
 */
export function TechGrid({ children }: { children: ReactNode }) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = (event.target as HTMLElement).closest<HTMLElement>("[data-tech]");
    if (!current) return;
    const cells = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[data-tech]"));
    const index = cells.indexOf(current);
    let next: HTMLElement | undefined;

    if (event.key === "ArrowRight") next = cells[index + 1];
    else if (event.key === "ArrowLeft") next = cells[index - 1];
    else if (event.key === "Home") next = cells[0];
    else if (event.key === "End") next = cells[cells.length - 1];
    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const box = current.getBoundingClientRect();
      const down = event.key === "ArrowDown";
      const rows = cells
        .map((cell) => ({ cell, box: cell.getBoundingClientRect() }))
        .filter(({ box: b }) => (down ? b.top > box.top + 1 : b.top < box.top - 1));
      if (rows.length) {
        const targetTop = down ? Math.min(...rows.map((r) => r.box.top)) : Math.max(...rows.map((r) => r.box.top));
        next = rows
          .filter((r) => Math.abs(r.box.top - targetTop) < 1)
          .sort((a, b) => Math.abs(a.box.left - box.left) - Math.abs(b.box.left - box.left))[0]?.cell;
      }
    } else return;

    event.preventDefault();
    if (!next) return;
    current.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  };

  return (
    <div onKeyDown={onKeyDown} aria-describedby="tech-grid-hint">
      <p id="tech-grid-hint" className="sr-only">
        Use the arrow keys to move between technologies.
      </p>
      {children}
    </div>
  );
}
