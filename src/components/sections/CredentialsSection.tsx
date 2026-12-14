import type { ReactNode } from "react";
import { FileBadge, GraduationCap, Users } from "lucide-react";
import { education, organizations, patents } from "@/lib/portfolio-data";
import { Band, SectionFrame } from "@/components/ui/SectionFrame";
import { Pills } from "@/components/ui/Pills";

/** One entry: icon rail on the left, content on the right (same rhythm as the experience timeline). */
function Entry({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[4.5rem_1fr]">
      <div aria-hidden="true" className="flex justify-center">
        <span className="tile mt-5 size-8 rounded-full">{icon}</span>
      </div>
      <div className="min-w-0 border-l border-border px-4 py-5 sm:px-6">{children}</div>
    </div>
  );
}

const glyph = { size: 16, strokeWidth: 1.75 } as const;

/** Education, organization and patent, in the CV's order. `#credentials` is kept as a legacy anchor. */
export function CredentialsSection() {
  return (
    <div id="credentials" className="scroll-mt-16">
      <SectionFrame id="education" title="Education">
        <Entry icon={<GraduationCap {...glyph} />}>
          <h3 className="text-lg font-semibold leading-snug tracking-tight">{education.institution}</h3>
          <p className="text-[0.9375rem]">{education.degree}</p>
          <p className="meta mt-0.5">
            {education.period}
            <span aria-hidden="true"> | </span>GPA {education.gpa}
          </p>
          <Pills items={education.focusAreas} label="Focus areas" className="mt-4" />
        </Entry>
      </SectionFrame>

      <Band />

      <SectionFrame id="organization" title="Organization" count={organizations.length}>
        {organizations.map((org) => (
          <Entry key={org.title} icon={<Users {...glyph} />}>
            <p className="text-sm font-medium">{org.organization}</p>
            <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight">{org.title}</h3>
            <p className="meta mt-0.5">{org.period}</p>
            <ul className="mt-3 max-w-[72ch] list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-muted-foreground marker:text-border">
              {org.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </Entry>
        ))}
      </SectionFrame>

      <Band />

      <SectionFrame id="patent" title="Patents & Certification" count={patents.length}>
        {patents.map((patent) => (
          <Entry key={patent.name} icon={<FileBadge {...glyph} />}>
            <p className="meta">
              {patent.title}
              <span aria-hidden="true"> | </span>
              {patent.year}
            </p>
            <h3 className="mt-1 max-w-[70ch] text-lg font-semibold leading-snug tracking-tight">{patent.name}</h3>
            <p className="mt-2">
              {/* Status is stated in text, not colour. */}
              <span className="pill text-foreground">Status: {patent.status}</span>
            </p>
            <p className="mt-3 max-w-[70ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{patent.description}</p>
          </Entry>
        ))}
      </SectionFrame>
    </div>
  );
}
