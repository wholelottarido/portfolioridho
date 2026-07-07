import { ArrowRight, Download, Mail } from "lucide-react";
import { personalInfo } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/Button";
import { SkillBadge } from "@/components/ui/SkillBadge";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-radial-glow" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="max-w-4xl space-y-5 sm:space-y-7">
          <p className="mb-4 inline-flex rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent shadow-sm backdrop-blur-xl">
            Fullstack & AI Developer
          </p>
          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {personalInfo.headline}
          </h1>
          <p
            className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 lg:text-lg"
          >
            {personalInfo.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button href="#projects">
              <ArrowRight size={16} />
              View Projects
            </Button>
            {/* Place the CV PDF at public/cv.pdf so this download link works correctly. */}
            <Button href={personalInfo.cvPath} variant="secondary" download ariaLabel="Download CV PDF">
              <Download size={16} />
              Download CV
            </Button>
            <Button href="#contact" variant="ghost">
              <Mail size={16} />
              Contact Me
            </Button>
          </div>

          <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
            <div className="rounded-2xl border border-white/70 bg-white/70 p-3 shadow-soft backdrop-blur-xl sm:p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Location</p>
              <p className="mt-1.5 text-sm text-slate-700">{personalInfo.location}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/70 p-3 shadow-soft backdrop-blur-xl sm:p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Focus</p>
              <p className="mt-1.5 text-sm text-slate-700">{personalInfo.education}</p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/70 p-3 shadow-soft backdrop-blur-xl sm:p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Availability</p>
              <p className="mt-1.5 text-sm text-slate-700">{personalInfo.availability}</p>
            </div>
          </div>

          <div className="hidden flex-wrap gap-2 pt-1 sm:flex">
            {["AI Agents", "RAG", "Healthcare Systems", "On-Premise Deployment", "Full-Stack Apps"].map((item) => (
              <SkillBadge key={item} label={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
