import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/lib/portfolio-data";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-sm font-semibold text-accent shadow-sm">
            RD
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">{personalInfo.name}</p>
            <p className="text-xs text-slate-500">{personalInfo.role}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <details className="group md:hidden">
          <summary className="list-none rounded-full border border-slate-200 bg-white/80 p-3 text-slate-700 shadow-sm transition hover:border-slate-300">
            <span className="sr-only">Toggle menu</span>
            <Menu size={18} className="group-open:hidden" />
            <X size={18} className="hidden group-open:block" />
          </summary>

          <div className="absolute left-0 right-0 top-full border-b border-white/70 bg-white/90 backdrop-blur-2xl">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-white hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
