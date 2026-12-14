import { experiences } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { InlineList } from "@/components/ui/InlineList";

export function ExperienceSection() {
  return (
    <SectionFrame id="experience" title="Experience">
      <ol className="list-none">
        {experiences.map((item) => (
          <li
            key={`${item.title}-${item.company}`}
            className="grid gap-x-8 gap-y-1 border-t border-divider py-5 first:border-t-0 first:pt-0 sm:grid-cols-[10.5rem_1fr]"
          >
            <p className="meta sm:pt-0.5">{item.period}</p>
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug tracking-tight">{item.title}</h3>
              <p className="text-sm text-muted-foreground">
                {item.company}
                {item.type !== item.company ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    {item.type}
                  </>
                ) : null}
              </p>
              <p className="mt-2 max-w-[65ch] text-[0.9375rem] leading-relaxed">{item.description}</p>
              {item.highlights.length ? (
                <details className="disclosure mt-2 text-[0.9375rem]">
                  <summary className="inline-flex min-h-8 items-center rounded-sm text-sm text-muted-foreground hover:text-foreground">
                    Highlights ({item.highlights.length})
                  </summary>
                  <ul className="mt-1 max-w-[65ch] list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground marker:text-border">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </details>
              ) : null}
              {item.tags?.length ? <InlineList items={item.tags} label={`${item.title} technologies`} className="mt-2" /> : null}
            </div>
          </li>
        ))}
      </ol>
    </SectionFrame>
  );
}
