import { experiences } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Experience across full-stack engineering, AI systems, and leadership."
          description="A concise timeline of freelance delivery, research leadership, AI infrastructure, and frontend design work."
        />
        <div className="mt-6">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </section>
  );
}
