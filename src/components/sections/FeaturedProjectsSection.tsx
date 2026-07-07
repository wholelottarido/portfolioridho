import { projects } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectCarousel } from "@/components/sections/ProjectCarousel";

export function FeaturedProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected case studies that show product thinking, AI systems, and delivery."
          description="These projects highlight full-stack execution, local AI infrastructure, healthcare workflows, and responsive frontend systems."
        />
        <ProjectCarousel />
        <div className="mt-4 hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
