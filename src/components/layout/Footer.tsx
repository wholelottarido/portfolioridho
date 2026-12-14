import Link from "next/link";
import { Mail, ExternalLink } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="brand" aria-label="Home">rmd.</Link><p className="text-sm text-slate-500">(c) 2026 Ridho Muhammad Dafi. Built with Next.js, TypeScript, and Tailwind CSS.</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {socialLinks.map((link) => {
            const icon = link.label === "Email" ? <Mail size={16} /> : <ExternalLink size={16} />;
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                {icon}
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                {icon}
                {link.label}
              </a>
            );
          })}
          <a
            href={personalInfo.cvPath}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
          >
            <ExternalLink size={16} />
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}
