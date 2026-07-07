import { cn } from "@/lib/utils";
import type { Experience } from "@/lib/portfolio-data";
import { SkillBadge } from "@/components/ui/SkillBadge";

type ExperienceTimelineProps = {
  experiences: Experience[];
};

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <div className="space-y-4">
      {experiences.map((experience) => (
        <article key={`${experience.company}-${experience.title}`} className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_1.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{experience.type}</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{experience.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{experience.company}</p>
              <p className="mt-2 text-sm text-slate-500">{experience.period}</p>
            </div>
            <div>
              <p className="text-sm leading-7 text-slate-600">{experience.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              {experience.tags?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.tags.map((tag) => (
                    <SkillBadge key={tag} label={tag} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
