import { education } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Education" title="Academic background and current focus." />
        <div className="mt-6 rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{education.period}</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900">{education.institution}</h3>
              <p className="mt-2 text-slate-600">{education.degree}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Current GPA</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{education.gpa}</p>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-medium text-slate-800">Focus areas</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {education.focusAreas.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-700 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
