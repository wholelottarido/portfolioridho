import { skills } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills / Tech Stack"
          title="Technical breadth with a strong bias toward building useful systems."
          description="Skills are grouped to make it easy for recruiters and collaborators to scan relevant strengths quickly."
        />
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
              <h3 className="text-lg font-semibold text-slate-900">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillBadge key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
