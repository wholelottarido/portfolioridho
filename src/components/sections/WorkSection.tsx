import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectCategories, projects, type Project } from "@/lib/portfolio-data";
import { ProjectMark } from "@/components/ui/ProjectMark";
import { Pills } from "@/components/ui/Pills";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { ProjectFilter } from "@/components/sections/ProjectFilter";
import { WordBadge } from "@/components/sections/GlassSurfaces";

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.value, c.label]));

function ProjectRow({ project }: { project: Project }) {
  const thumbnail = project.snapshots?.[0];
  return (
    <li
      data-category={project.category}
      className="group relative grid grid-cols-[auto_1fr] gap-x-4 border-b border-divider px-4 py-5 transition-colors last:border-b-0 hover:bg-surface/60 sm:gap-x-5 sm:px-6"
    >
      <ProjectMark title={project.title} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-semibold leading-snug tracking-tight">
              {/* Stretched link: the whole block is the click target, with one link in the accessibility tree. */}
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:-outline-offset-2 group-has-[:focus-visible]:outline-focus"
              >
                {project.title}
              </Link>
            </h3>
            {project.badge ? <WordBadge word={project.badge} /> : null}
          </div>
          <p className="meta">
            <span className="sr-only">Category: </span>
            {categoryLabel[project.category]}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
        <div className={thumbnail ? "sm:grid sm:grid-cols-[1fr_14rem] sm:gap-x-6 lg:grid-cols-[1fr_17rem]" : undefined}>
          {thumbnail ? (
            // Decorative here: the row text describes the project; the case study repeats the image with full alt text.
            <span className="mt-3 block aspect-[16/10] overflow-hidden rounded-md border border-border bg-surface sm:order-last">
              <Image
                src={thumbnail.src}
                alt=""
                width={thumbnail.width}
                height={thumbnail.height}
                sizes="(min-width: 1024px) 272px, (min-width: 640px) 224px, 80vw"
                className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </span>
          ) : null}
          <div className="flex min-w-0 flex-col">
            <p className="mt-2 max-w-[70ch] text-[0.9375rem] leading-relaxed">{project.shortDescription}</p>
            <p className="meta mt-2">
              <span>Role: </span>
              <span className="text-foreground">{project.role}</span>
            </p>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
              <Pills items={project.techStack.slice(0, 5)} label={`${project.title} key technologies`} />
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground"
              >
                Explore
                <ArrowRight size={14} strokeWidth={1.75} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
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
    <SectionFrame id="projects" title="Projects" count={projects.length}>
      <ProjectFilter
        options={options}
        heading={<p className="w-fit rounded-md bg-background px-2 py-1 text-sm text-muted-foreground">Case studies in AI systems, web applications and product design.</p>}
      >
        <ol>
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ol>
      </ProjectFilter>
    </SectionFrame>
  );
}
