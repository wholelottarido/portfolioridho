import { skills } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";

/** Groups come straight from the source data; no proficiency scores. */
export function SkillsSection() {
  return (
    <SectionFrame id="skills" title="Technical expertise">
      <dl>
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid gap-x-8 gap-y-1 border-t border-divider py-3 first:border-t-0 first:pt-0 sm:grid-cols-[12rem_1fr]"
          >
            <dt className="text-sm font-medium">{group.category}</dt>
            <dd className="text-[0.9375rem] text-muted-foreground">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </SectionFrame>
  );
}
