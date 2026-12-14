import type { ReactNode } from "react";
import { Briefcase, Clock, Code, Download, Github, GraduationCap, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { personalInfo, socialLinks } from "@/lib/portfolio-data";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { LocalTime } from "@/components/ui/LocalTime";
import { LinkTile } from "@/components/ui/LinkTile";

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;
const linkedIn = socialLinks.find((link) => link.label === "LinkedIn");
const github = socialLinks.find((link) => link.label === "GitHub");
// Phone is shown only while `showPublicPhone` is true (pending owner privacy review).
const showPhone = personalInfo.showPublicPhone && Boolean(personalInfo.phone);

function InfoRow({ icon: glyph, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="tile size-10 rounded-xl">{glyph}</span>
      <div className="min-w-0">
        <dt className="meta">{label}</dt>
        <dd className="text-sm font-medium leading-snug">{children}</dd>
      </div>
    </div>
  );
}

export function ProfileSection() {
  return (
    <>
      <HeroBanner />

      <section id="home" aria-labelledby="home-title" className="bleed-t scroll-mt-16">
        <div className="grid md:grid-cols-[1fr_17rem]">
          <div className="min-w-0 px-4 py-6 sm:px-6 sm:py-8">
            <h1 id="home-title" className="text-[clamp(1.625rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.03em]">
              <span className="text-muted-foreground">Hi, I&apos;m </span>
              <span className="hatch inline-block border border-dashed border-border px-1.5">
                {personalInfo.name}
              </span>
            </h1>
            <p className="mt-3 font-mono text-sm text-muted-foreground">{personalInfo.role}</p>
            <p className="mt-4 max-w-[58ch] leading-relaxed">{personalInfo.headline}</p>

            <dl className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <InfoRow icon={<Code {...icon} />} label="Role">
                {personalInfo.role}
              </InfoRow>
              <InfoRow icon={<Briefcase {...icon} />} label="Currently">
                {personalInfo.currentRole}
              </InfoRow>
              <InfoRow icon={<MapPin {...icon} />} label="Based in">
                {personalInfo.location}
              </InfoRow>
              <InfoRow icon={<Clock {...icon} />} label="Local time">
                <LocalTime timeZone={personalInfo.timeZone} zoneLabel="WIB (UTC+7)" />
              </InfoRow>
              <InfoRow icon={<Mail {...icon} />} label="Email">
                <a href={`mailto:${personalInfo.email}`} className="link break-all">
                  {personalInfo.email}
                </a>
              </InfoRow>
              {showPhone ? (
                <InfoRow icon={<Phone {...icon} />} label="Phone">
                  <a href={`tel:${personalInfo.phone}`} className="link">
                    {personalInfo.phone}
                  </a>
                </InfoRow>
              ) : null}
              <InfoRow icon={<GraduationCap {...icon} />} label="Education">
                Politeknik Elektronika Negeri Surabaya · 2022 - 2026
              </InfoRow>
            </dl>
          </div>

          {/* Monogram portrait and résumé download. */}
          <div className="flex flex-col items-center justify-center gap-6 border-t border-border px-4 py-8 md:border-l md:border-t-0">
            <div className="relative" aria-hidden="true">
              <span className="ring-turn absolute -inset-3 rounded-full border border-dashed border-border" />
              <span className="hatch flex size-36 items-center justify-center rounded-full border border-border font-mono text-4xl font-semibold tracking-tight">
                <span className="rounded-md bg-background px-1.5">
                  rd<span className="text-muted-foreground">.</span>
                </span>
              </span>
              <span className="absolute -right-10 -top-4 whitespace-nowrap rounded-lg border border-border bg-background px-2 py-1 font-mono text-xs shadow-sm">
                open to work
                <span className="absolute -bottom-[5px] left-3 size-2 rotate-45 border-b border-r border-border bg-background" />
              </span>
            </div>
            <p className="text-center text-sm text-muted-foreground">{personalInfo.availability}</p>
            <a
              href={personalInfo.cvPath}
              download
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium shadow-sm transition-colors hover:bg-surface"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              Resume
              <span className="sr-only"> (PDF download)</span>
            </a>
          </div>
        </div>

        <ul aria-label="Profiles" className="grid divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {linkedIn ? (
            <li>
              <LinkTile href={linkedIn.href} icon={<Linkedin {...icon} />} name="LinkedIn" detail="in/ridhomuhammaddafi" />
            </li>
          ) : null}
          {github ? (
            <li className="sm:border-l-0">
              <LinkTile href={github.href} icon={<Github {...icon} />} name="GitHub" detail="@wholelottarido" />
            </li>
          ) : null}
        </ul>
      </section>
    </>
  );
}
