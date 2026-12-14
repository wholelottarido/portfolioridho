import Link from "next/link";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { Monogram } from "@/components/layout/Monogram";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="frame frame-ruled">
        <div aria-hidden="true" className="hatch h-6 border-b border-border" />
        <div className="flex flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label={`${personalInfo.name}, home`} className="rounded-sm">
              <Monogram />
            </Link>
            <p className="meta">© 2026 {personalInfo.name}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link text-muted-foreground hover:text-foreground"
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                  {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
