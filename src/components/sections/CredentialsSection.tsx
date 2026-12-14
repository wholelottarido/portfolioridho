import { education, organizations, patents } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";

function Block({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div id={id} className="grid scroll-mt-16 gap-x-8 gap-y-1 border-t border-divider py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr]">
      <h3 className="meta sm:pt-0.5">{label}</h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Education, leadership and the pending patent, kept compact. */
export function CredentialsSection() {
  return (
    <SectionFrame id="credentials" title="Education, leadership & patent">
      <Block id="education" label="Education">
        <p className="font-semibold leading-snug tracking-tight">{education.institution}</p>
        <p className="text-sm text-muted-foreground">{education.degree}</p>
        <p className="meta mt-1">
          {education.period}
          <span aria-hidden="true"> · </span>GPA {education.gpa}
        </p>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">
          <span className="text-foreground">Focus areas: </span>
          {education.focusAreas.join(", ")}
        </p>
      </Block>

      <Block id="organization" label="Leadership">
        {organizations.map((org) => (
          <div key={org.title}>
            <p className="font-semibold leading-snug tracking-tight">{org.title}</p>
            <p className="text-sm text-muted-foreground">{org.organization}</p>
            <p className="meta mt-1">{org.period}</p>
            <p className="mt-2 max-w-[65ch] text-[0.9375rem] leading-relaxed">{org.description}</p>
            <details className="disclosure mt-2 text-[0.9375rem]">
              <summary className="inline-flex min-h-8 items-center rounded-sm text-sm text-muted-foreground hover:text-foreground">
                Highlights ({org.highlights.length})
              </summary>
              <ul className="mt-1 max-w-[65ch] list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground marker:text-border">
                {org.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </Block>

      <Block id="patent" label="Patent">
        {patents.map((patent) => (
          <div key={patent.name}>
            <p className="font-semibold leading-snug tracking-tight">{patent.name}</p>
            <p className="meta mt-1">
              {patent.title}
              <span aria-hidden="true"> · </span>
              {patent.year}
              <span aria-hidden="true"> · </span>
              {/* Status is stated in text, not colour. */}
              <span className="rounded-sm border border-border px-1.5 py-px text-foreground">Status: {patent.status}</span>
            </p>
            <p className="mt-2 max-w-[65ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{patent.description}</p>
          </div>
        ))}
      </Block>
    </SectionFrame>
  );
}
