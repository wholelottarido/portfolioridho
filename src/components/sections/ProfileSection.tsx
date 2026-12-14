import { Download } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { ExternalLink } from "@/components/ui/ExternalLink";

const profileLinks = socialLinks.filter((link) => link.label === "GitHub" || link.label === "LinkedIn");

export function ProfileSection() {
  return (
    <>
      {/* Typographic signature band; decorative only. */}
      <div aria-hidden="true" className="grid h-24 grid-cols-[1fr_auto] border-b border-border sm:h-28">
        <div className="flex items-end px-4 pb-3 sm:px-8">
          <span className="meta">rd. / portfolio</span>
        </div>
        <div className="hatch w-24 border-l border-border sm:w-56" />
      </div>

      <section id="home" aria-labelledby="home-title" className="scroll-mt-16 px-4 pb-10 pt-8 sm:px-8 sm:pt-10">
        <h1 id="home-title" className="text-[clamp(1.75rem,4.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
          {personalInfo.name}
        </h1>
        <p className="mt-1 text-base font-medium text-muted-foreground">{personalInfo.role}</p>
        <p className="mt-5 max-w-[62ch] text-[1.0625rem] leading-relaxed">{personalInfo.headline}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {personalInfo.location}
          <span aria-hidden="true"> · </span>
          {personalInfo.availability}
        </p>

        <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.9375rem]">
          <li>
            <a
              href={personalInfo.cvPath}
              download
              className="inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-85"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              Resume
              <span className="sr-only"> (PDF download)</span>
            </a>
          </li>
          {profileLinks.map((link) => (
            <li key={link.label}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
          <li>
            <a href="#contact" className="link">
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
