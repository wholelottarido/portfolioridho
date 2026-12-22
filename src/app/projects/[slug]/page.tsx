import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { personalInfo, projectCategories, projects } from "@/lib/portfolio-data";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Pills } from "@/components/ui/Pills";
import { ProjectMark } from "@/components/ui/ProjectMark";
import { Band } from "@/components/ui/SectionFrame";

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

/** Numbered row: label column with a dashed rule, content on the right (same rhythm as Tech Stack). */
function Block({ index, title, children }: { index: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid border-b border-divider last:border-b-0 sm:grid-cols-[14rem_1fr]">
      <h2 className="flex gap-3 border-b border-dashed border-border px-4 py-3 text-sm font-semibold tracking-tight sm:border-b-0 sm:border-r sm:px-6 sm:py-5">
        <span className="meta shrink-0 font-normal">{String(index).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="min-w-0 max-w-[70ch] px-4 py-4 text-[0.9375rem] leading-relaxed sm:px-6 sm:py-5">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const category = projectCategories.find((c) => c.value === project.category)?.label;
  const architectureSteps = project.architecture?.split(" -> ").filter(Boolean) ?? [];
  const links = [
    ...(project.websiteLinks ?? []),
    ...(project.prototypeLinks ?? []),
    ...(project.demoLinks ?? []),
    ...(project.sourceLinks ?? [])
  ];
  const index = projects.findIndex((item) => item.slug === project.slug);
  const related = [1, 2, 3].map((offset) => projects[(index + offset) % projects.length]);

  return (
    <div className="frame frame-ruled">
      <article>
        <div className="bleed-b px-4 py-3 sm:px-6">
          <nav aria-label="Breadcrumb">
            <Link
              href="/#projects"
              className="inline-flex min-h-8 items-center gap-1.5 rounded-sm text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              All work
            </Link>
          </nav>
        </div>

        <header className="px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex items-start gap-4">
            <ProjectMark title={project.title} className="mt-1 hidden sm:inline-flex" />
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">
                {project.subtitle}
                {category ? <span className="meta"> · {category}</span> : null}
              </p>
              <h1 className="mt-1 text-[clamp(1.75rem,4.2vw,2.5rem)] font-bold leading-tight tracking-[-0.03em]">{project.title}</h1>
              <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed">{project.shortDescription}</p>
            </div>
          </div>
        </header>

        <dl className="grid border-t border-border text-[0.9375rem] sm:grid-cols-[14rem_1fr]">
          <dt className="meta border-b border-dashed border-border px-4 pt-3 sm:border-r sm:px-6 sm:py-3">Role</dt>
          <dd className="border-b border-divider px-4 pb-3 sm:px-6 sm:py-3">{project.role}</dd>
          <dt className="meta border-b border-dashed border-border px-4 pt-3 sm:border-r sm:px-6 sm:py-3">Stack</dt>
          <dd className="border-b border-divider px-4 pb-3 pt-1 sm:px-6 sm:py-3">
            <Pills items={project.techStack} label="Technologies" />
          </dd>
          {links.length ? (
            <>
              <dt className="meta border-dashed border-border px-4 pt-3 sm:border-r sm:px-6 sm:py-3">Links</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1 px-4 pb-3 sm:px-6 sm:py-3">
                {links.map((link) => (
                  <ExternalLink key={`${link.label}-${link.href}`} href={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
              </dd>
            </>
          ) : null}
        </dl>

        <Band />

        {project.snapshots?.length ? (
          <>
            <section aria-labelledby="snapshots-title">
              <h2 id="snapshots-title" className="section-heading section-title">
                Snapshots
              </h2>
              <div className="grid gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6">
                {project.snapshots.map((shot, i, all) => {
                  // The first one spans the grid; so does the second when it would sit alone in a half-empty row.
                  const wide = i === 0 || all.length === 2;
                  return (
                    <figure key={shot.src} className={wide ? "sm:col-span-2" : undefined}>
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        priority={i === 0}
                        sizes={wide ? "(min-width: 1024px) 976px, 92vw" : "(min-width: 1024px) 480px, (min-width: 640px) 46vw, 92vw"}
                        className="h-auto w-full rounded-md border border-border bg-surface"
                      />
                      <figcaption className="meta mt-2">{shot.caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
            <Band />
          </>
        ) : null}

        <div>
          {[
            { title: "Summary", body: <p>{project.fullDescription}</p> },
            ...(project.caseStudySections ?? []).map((section) => ({ title: section.title, body: <p>{section.content}</p> })),
            ...(architectureSteps.length
              ? [
                  {
                    title: "Architecture",
                    body: (
                      <>
                        <ol className="flex flex-col gap-1.5 font-mono text-[0.8125rem]">
                          {architectureSteps.map((step, i) => (
                            <li key={`${step}-${i}`} className="flex items-baseline gap-3">
                              <span className="w-5 shrink-0 text-right text-muted-foreground">{i + 1}</span>
                              <span className="rounded-md border border-border bg-surface px-2 py-1">{step}</span>
                            </li>
                          ))}
                        </ol>
                        <p className="meta mt-3">Request flow, top to bottom.</p>
                      </>
                    )
                  }
                ]
              : []),
            {
              title: "Key features",
              body: (
                <ul className="list-disc space-y-1 pl-5 marker:text-border">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )
            },
            ...(project.result ? [{ title: "Evaluation", body: <p>{project.result}</p> }] : [])
          ].map((block, i) => (
            <Block key={block.title} index={i + 1} title={block.title}>
              {block.body}
            </Block>
          ))}
        </div>

        {project.embedUrl ? (
          <>
            <Band />
            <section aria-labelledby="embed-title">
              <h2 id="embed-title" className="section-heading section-title">
                {project.embedTitle ?? "Prototype preview"}
              </h2>
              <figure className="px-4 py-5 sm:px-6">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface sm:aspect-video">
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
          </>
        ) : null}
      </article>

      <Band />

      <aside aria-labelledby="related-title">
        <h2 id="related-title" className="section-heading section-title">
          More work
        </h2>
        <ul>
          {related.map((item) => (
            <li key={item.slug} className="border-b border-divider last:border-b-0">
              <Link
                href={`/projects/${item.slug}`}
                className="group flex min-h-12 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface focus-visible:-outline-offset-2 sm:px-6"
              >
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

      <Band />

      <section aria-labelledby="cta-title" className="px-4 py-8 text-center sm:px-6">
        <h2 id="cta-title" className="section-title">
          Working on something similar?
        </h2>
        <p className="mx-auto mt-2 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
          Interested in a role, internship, or collaboration? Reach out and let&apos;s discuss how I can help build reliable products, AI
          systems, and modern web applications.
        </p>
        <p className="mt-5 flex flex-wrap justify-center gap-3 text-sm font-medium">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex h-10 items-center rounded-full bg-foreground px-5 text-background transition-opacity hover:opacity-85"
          >
            Email me
          </a>
          <a
            href={personalInfo.cvPath}
            download
            className="inline-flex h-10 items-center rounded-full border border-border px-5 shadow-sm transition-colors hover:bg-surface"
          >
            Download CV<span className="sr-only"> (PDF)</span>
          </a>
        </p>
      </section>
    </div>
  );
}
