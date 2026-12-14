"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/lib/portfolio-data";
import { Monogram } from "@/components/layout/Monogram";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

/** Tracks which home section is under the header for aria-current. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-72px 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const isCurrent = (href: string) => {
    const id = href.replace("#", "");
    if (!isHome) return id === "projects" && pathname.startsWith("/projects");
    return active === id;
  };

  const links = navLinks.map((link) => ({ ...link, current: isCurrent(link.href) }));

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm supports-[backdrop-filter]:bg-background/75">
      <div className="frame frame-ruled flex h-16 items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-sm" aria-label={`${personalInfo.name}, home`}>
          <Monogram />
          <span className="hidden text-sm font-medium tracking-tight min-[380px]:inline">{personalInfo.name}</span>
        </Link>

        <div className="flex items-center gap-1" data-nav-capsule>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-0.5 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    aria-current={link.current ? "true" : undefined}
                    className="inline-flex h-10 items-center rounded-full px-3 text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-1 aria-[current=true]:underline-offset-[6px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={personalInfo.cvPath}
                  className="inline-flex h-10 items-center rounded-full px-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-border bg-background md:hidden"
      >
        <ul className="frame flex flex-col px-2 py-2 text-[0.9375rem]">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={`/${link.href}`}
                aria-current={link.current ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center px-2 text-muted-foreground hover:text-foreground aria-[current=true]:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={personalInfo.cvPath} onClick={() => setOpen(false)} className="flex min-h-11 items-center px-2 text-muted-foreground hover:text-foreground">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
