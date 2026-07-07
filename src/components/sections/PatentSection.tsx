import { patents } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PatentSection() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Patent / Certification" title="Pending patent claim and innovation work." />
        <div className="mt-6 max-w-3xl rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
          {patents.map((patent) => (
            <div key={patent.name}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent shadow-sm">
                  {patent.status}
                </span>
                <span className="text-sm text-slate-500">{patent.year}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{patent.title}</h3>
              <p className="mt-2 text-sm font-medium text-slate-800">{patent.name}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{patent.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
