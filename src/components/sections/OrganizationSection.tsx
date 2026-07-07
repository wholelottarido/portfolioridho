import { organizations } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OrganizationSection() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Organization & Leadership" title="Leadership in student development and organizational operations." />
        <div className="mt-6 space-y-4">
          {organizations.map((org) => (
            <article key={org.title} className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
              <div className="grid gap-4 lg:grid-cols-[1.1fr_1.9fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{org.period}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{org.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{org.organization}</p>
                </div>
                <div>
                  <p className="text-sm leading-7 text-slate-600">{org.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {org.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
