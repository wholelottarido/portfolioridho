import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectCategories, projects, type Project } from "@/lib/portfolio-data";
import { ProjectMark } from "@/components/ui/ProjectMark";
import { InlineList } from "@/components/ui/InlineList";
import { ProjectFilter } from "@/components/sections/ProjectFilter";

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.value, c.label]));

function ProjectRow({ project }: { project: Project }) {
  return (
    <li
      data-category={project.category}
      className="group relative grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-divider py-5 first:border-t-0 sm:grid-cols-[auto_1fr_auto] sm:gap-x-5"
    >
      <ProjectMark title={project.title} className="row-span-2 sm:row-span-1" />
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug tracking-tight">
          {/* Stretched link: the whole row is the click target, with one link in the accessibility tree. */}
          <Link
            href={`/projects/${project.slug}`}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-4 group-has-[:focus-visible]:outline-focus"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{project.subtitle}</p>
        <p className="mt-2 max-w-[65ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{project.shortDescription}</p>
        <p className="mt-2 text-sm">
          <span className="text-muted-foreground">Role: </span>
          {project.role}
        </p>
        <InlineList items={project.techStack.slice(0, 4)} label={`${project.title} key technologies`} className="mt-2" />
      </div>
      <div className="col-start-2 flex items-center justify-between gap-3 self-start sm:col-start-3 sm:flex-col sm:items-end sm:gap-1.5 sm:pt-0.5">
        <p className="meta">
          <span className="sr-only">Category: </span>
          {categoryLabel[project.category]}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
        >
          Case study
          <ArrowRight size={14} strokeWidth={1.75} className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </li>
  );
}

export function WorkSection() {
  const options = [
    { value: "all", label: "All", count: projects.length },
    ...projectCategories.map((c) => ({
      ...c,
      count: projects.filter((p) => p.category === c.value).length
    }))
  ];

  return (
    <section id="projects" aria-labelledby="projects-title" className="section scroll-mt-16">
      <ProjectFilter
        options={options}
        heading={
          <div>
            <h2 id="projects-title" className="section-title">
              Selected work
            </h2>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">Case studies in AI systems, web applications and product design.</p>
          </div>
        }
      >
        <ol className="list-none">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ol>
      </ProjectFilter>
    </section>
  );
}
