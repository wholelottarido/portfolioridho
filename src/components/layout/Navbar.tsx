"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["Work", "projects"], ["About", "about"], ["Experience", "experience"], ["Skills", "skills"]];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const rect = ref.current?.firstElementChild?.getBoundingClientRect(); const y = rect ? rect.top + rect.height / 2 : 47;
      setDark(Array.from(document.querySelectorAll('[data-header-dark]')).some(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; }));
    }); };
    const escape = (e: KeyboardEvent) => { if(e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    ['scroll', 'resize', 'hashchange', 'pageshow', 'scene-theme'].forEach(e => window.addEventListener(e, update, {passive:true}));
    document.addEventListener('keydown', escape); document.addEventListener('pointerdown', close); update();
    const ro = new ResizeObserver(update); ro.observe(document.body);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); ['scroll', 'resize', 'hashchange', 'pageshow', 'scene-theme'].forEach(e => window.removeEventListener(e, update)); document.removeEventListener('keydown', escape); document.removeEventListener('pointerdown', close); };
  }, []);
  return <header ref={ref} className={`floating-header ${dark ? 'on-dark' : ''}`}>
    <div className="glass-capsule"><Link href="/" className="brand" aria-label="Ridho Muhammad Dafi home">rmd<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Primary">{links.map(([label,id]) => <a key={id} href={`/#${id}`}>{label}</a>)}</nav>
      <a href="/#contact" className="talk-link" onClick={() => setOpen(false)}>Let&apos;s talk <span aria-hidden>↗</span></a>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{links.map(([label,id]) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>}
  </header>;
}
