import { personalInfo } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";

export function AboutSection() {
  return (
    <SectionFrame id="about" title="About">
      <p className="max-w-[65ch] leading-relaxed">{personalInfo.description}</p>
      <dl className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[9rem_1fr]">
        <dt className="meta">Based in</dt>
        <dd>{personalInfo.location}</dd>
        <dt className="meta">Studying</dt>
        <dd>{personalInfo.education}</dd>
        <dt className="meta">Open to</dt>
        <dd>{personalInfo.availability}</dd>
      </dl>
    </SectionFrame>
  );
}
