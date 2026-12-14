import { Briefcase, FileBadge, GraduationCap, Handshake, Stethoscope, User } from "lucide-react";
import { aboutPoints } from "@/lib/portfolio-data";
import { SectionFrame } from "@/components/ui/SectionFrame";

const icons = {
  user: User,
  briefcase: Briefcase,
  health: Stethoscope,
  patent: FileBadge,
  education: GraduationCap,
  open: Handshake
};

export function AboutSection() {
  return (
    <SectionFrame id="about" title="About">
      <ul>
        {aboutPoints.map((point) => {
          const Icon = icons[point.icon];
          return (
            <li key={point.text} className="grid grid-cols-[3.5rem_1fr] border-b border-divider last:border-b-0 sm:grid-cols-[4.5rem_1fr]">
              <span className="flex justify-center pt-4">
                <span className="tile size-8 rounded-lg">
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </span>
              <p className="border-l border-dashed border-border px-4 py-4 font-mono text-sm leading-relaxed sm:px-6">{point.text}</p>
            </li>
          );
        })}
      </ul>
    </SectionFrame>
  );
}
