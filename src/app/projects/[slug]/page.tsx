import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { personalInfo, projectCategories, projects } from "@/lib/portfolio-data";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { InlineList } from "@/components/ui/InlineList";
import { ProjectMark } from "@/components/ui/ProjectMark";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${personalInfo.name}`,
    description: project.shortDescription
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-2 border-t border-divider py-6 first:border-t-0 sm:grid-cols-[9rem_1fr]">
      <h2 className="text-sm font-semibold tracking-tight sm:pt-0.5">{title}</h2>
      <div className="min-w-0 max-w-[65ch] text-[0.9375rem] leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const category = projectCategories.find((c) => c.value === project.category)?.label;
  const architectureSteps = project.architecture?.split(" -> ").filter(Boolean) ?? [];
  const links = [...(project.websiteLinks ?? []), ...(project.prototypeLinks ?? []), ...(project.demoLinks ?? [])];
  const index = projects.findIndex((item) => item.slug === project.slug);
  const related = [1, 2, 3].map((offset) => projects[(index + offset) % projects.length]);

  return (
    <div className="frame frame-ruled">
      <article>
        <div className="px-4 pb-8 pt-6 sm:px-8">
          <nav aria-label="Breadcrumb">
            <Link
              href="/#projects"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-sm text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              All work
            </Link>
          </nav>

          <header className="mt-6 flex items-start gap-4">
            <ProjectMark title={project.title} className="mt-1 hidden sm:inline-flex" />
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">
                {project.subtitle}
                {category ? <span className="meta"> · {category}</span> : null}
              </p>
              <h1 className="mt-1 text-[clamp(1.75rem,4.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
                {project.title}
              </h1>
              <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed">{project.shortDescription}</p>
            </div>
          </header>

          <dl className="mt-8 grid gap-x-8 gap-y-3 border-t border-border pt-5 text-[0.9375rem] sm:grid-cols-[9rem_1fr]">
            <dt className="meta sm:pt-0.5">Role</dt>
            <dd>{project.role}</dd>
            <dt className="meta sm:pt-0.5">Stack</dt>
            <dd>
              <InlineList items={project.techStack} label="Technologies" className="text-foreground" />
            </dd>
            {links.length ? (
              <>
                <dt className="meta sm:pt-0.5">Links</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1">
                  {links.map((link) => (
                    <ExternalLink key={`${link.label}-${link.href}`} href={link.href}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </dd>
              </>
            ) : null}
          </dl>
        </div>

        <div className="border-t border-border px-4 sm:px-8">
          <Block title="Summary">
            <p>{project.fullDescription}</p>
          </Block>

          {project.caseStudySections?.map((section) => (
            <Block key={section.title} title={section.title}>
              <p>{section.content}</p>
            </Block>
          ))}

          {architectureSteps.length ? (
            <Block title="Architecture">
              <ol className="flex flex-col gap-1.5 font-mono text-[0.8125rem]">
                {architectureSteps.map((step, i) => (
                  <li key={`${step}-${i}`} className="flex items-baseline gap-3">
                    <span className="w-5 shrink-0 text-right text-muted-foreground">{i + 1}</span>
                    <span className="rounded-[3px] border border-border bg-surface px-2 py-1">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="meta mt-3">Request flow, top to bottom.</p>
            </Block>
          ) : null}

          <Block title="Key features">
            <ul className="list-disc space-y-1 pl-5 marker:text-border">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </Block>

          {project.result ? (
            <Block title="Evaluation">
              <p>{project.result}</p>
            </Block>
          ) : null}

          {project.embedUrl ? (
            <section className="border-t border-divider py-6">
              <h2 className="text-sm font-semibold tracking-tight">{project.embedTitle ?? "Prototype preview"}</h2>
              <figure className="mt-3">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-border bg-surface sm:aspect-video">
                  <iframe
                    title={project.embedTitle ?? `${project.title} Figma prototype`}
                    src={project.embedUrl}
                    className="size-full"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <figcaption className="meta mt-2">Embedded Figma prototype. Interact inside the frame or open it in Figma.</figcaption>
              </figure>
            </section>
          ) : null}
        </div>
      </article>

      <aside aria-labelledby="related-title" className="section">
        <h2 id="related-title" className="section-title">
          More work
        </h2>
        <ul className="mt-4">
          {related.map((item) => (
            <li key={item.slug} className="border-t border-divider first:border-t-0">
              <Link href={`/projects/${item.slug}`} className="group flex min-h-12 items-center justify-between gap-4 rounded-sm py-3">
                <span>
                  <span className="font-medium">{item.title}</span>
                  <span className="meta block">{item.subtitle}</span>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      <section aria-labelledby="cta-title" className="section">
        <h2 id="cta-title" className="section-title">
          Working on something similar?
        </h2>
        <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-muted-foreground">
          Interested in a role, internship, or collaboration? Reach out and let&apos;s discuss how I can help build reliable products, AI
          systems, and modern web applications.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
          <a href={`mailto:${personalInfo.email}`} className="link">
            Email me
          </a>
          <a href={personalInfo.cvPath} download className="link">
            Download CV<span className="sr-only"> (PDF)</span>
          </a>
        </p>
      </section>
    </div>
  );
}
