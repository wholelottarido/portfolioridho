import { experiences } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { Pills } from "@/components/ui/Pills";

/** Two-letter mark from a company name, ignoring legal prefixes such as "PT". */
function initials(name: string) {
  const words = name
    .replace(/[^A-Za-z\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !/^(PT|Tbk)$/i.test(word));
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? name).slice(0, 2)).toUpperCase();
}

export function ExperienceSection() {
  return (
    <SectionFrame id="experience" title="Experience" count={experiences.length}>
      <ol>
        {experiences.map((item) => {
          const current = /present/i.test(item.period);
          return (
            <li
              key={`${item.title}-${item.company}`}
              className="grid grid-cols-[3.5rem_1fr] border-b border-divider last:border-b-0 sm:grid-cols-[4.5rem_1fr]"
            >
              {/* Timeline rail with the company mark. */}
              <div aria-hidden="true" className="relative flex justify-center">
                <span className="absolute inset-y-0 left-1/2 border-l border-dashed border-border" />
                <span className="tile relative mt-5 size-8 rounded-full font-mono text-[0.6875rem] font-semibold text-foreground">
                  {initials(item.company)}
                </span>
              </div>

              <div className="min-w-0 border-l border-border px-4 py-5 sm:px-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="text-sm font-medium">{item.company}</p>
                  {current ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <span aria-hidden="true" className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground opacity-40" />
                        <span className="relative inline-flex size-2 rounded-full bg-foreground" />
                      </span>
                      Current
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight">{item.title}</h3>
                <p className="meta mt-0.5">
                  {item.type}
                  <span aria-hidden="true"> | </span>
                  {item.period}
                </p>
                <ul className="mt-3 max-w-[72ch] list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-muted-foreground marker:text-border">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {item.tags?.length ? <Pills items={item.tags} label={`${item.title} technologies`} className="mt-4" /> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </SectionFrame>
  );
}
