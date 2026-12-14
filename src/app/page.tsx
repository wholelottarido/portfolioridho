import { ProfileSection } from "@/components/sections/ProfileSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Band } from "@/components/ui/SectionFrame";

export default function HomePage() {
  return (
    <div className="frame frame-ruled">
      <ProfileSection />
      <Band />
      <AboutSection />
      <Band />
      <ExperienceSection />
      <Band />
      <WorkSection />
      <Band />
      <SkillsSection />
      <Band />
      <CredentialsSection />
      <Band />
      <ContactSection />
    </div>
  );
}
