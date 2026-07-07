import { ArrowRight, ExternalLink } from "lucide-react";
import { TechStack } from "@/components/ui/TechStack";
import type { Project } from "@/lib/portfolio-data";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const quickLinks = [
    ...(project.websiteLinks ?? []),
    ...(project.prototypeLinks ?? []),
    ...(project.demoLinks ?? [])
  ].slice(0, 2);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
      <div className="flex h-full flex-col">
        <div className="mb-3 sm:mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{project.subtitle}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">{project.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{project.shortDescription}</p>
        </div>

        <div className="mb-3 rounded-xl border border-slate-200 bg-white/80 p-3 shadow-sm sm:mb-4 sm:p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Role</p>
          <p className="mt-1.5 text-sm text-slate-700">{project.role}</p>
        </div>

        <div className="mb-3 flex-1 sm:mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Key Features</p>
          <ul className="space-y-2 text-sm text-slate-600">
            {project.features.slice(0, 4).map((feature, index) => (
              <li key={feature} className={`${index >= 2 ? "hidden sm:flex" : "flex"} gap-2`}>
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-4 sm:mb-5">
          <TechStack items={project.techStack.slice(0, 8)} />
        </div>

        <div className="mt-auto flex flex-wrap gap-2 sm:gap-3">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-xs text-slate-700 transition hover:border-slate-300 hover:bg-white sm:px-4 sm:text-sm"
            >
              <ExternalLink size={16} />
              {link.label}
            </a>
          ))}
          <a
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-2 text-xs font-medium text-white transition hover:bg-accent/90 sm:px-4 sm:text-sm"
          >
            View Case Study
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
