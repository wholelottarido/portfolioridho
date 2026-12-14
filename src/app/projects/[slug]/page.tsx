import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects, personalInfo } from "@/lib/portfolio-data";
import { TechStack } from "@/components/ui/TechStack";
import { ArchitectureFlow } from "@/components/ui/ArchitectureFlow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const architectureSteps = project.architecture?.split(" -> ").filter(Boolean) ?? [];

  return (
    <div className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-slate-900">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mt-4 rounded-[2rem] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl sm:mt-5 sm:p-8">
          <SectionHeading eyebrow="Project Case Study" title={project.title} description={project.subtitle} />
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr] sm:mt-5 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div>
                <p className="text-sm text-slate-500">Role</p>
                <p className="mt-1.5 text-base text-slate-800">{project.role}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Short Description</p>
                <p className="mt-1.5 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{project.shortDescription}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Tech Stack</p>
                <div className="mt-2 sm:mt-3">
                  <TechStack items={project.techStack} />
                </div>
              </div>
              {project.websiteLinks?.length || project.prototypeLinks?.length || project.demoLinks?.length ? (
                <div>
                  <p className="text-sm text-slate-500">Links</p>
                  <div className="mt-2 flex flex-wrap gap-2 sm:mt-3 sm:gap-3">
                    {[...(project.websiteLinks ?? []), ...(project.prototypeLinks ?? []), ...(project.demoLinks ?? [])].map((link) => (
                      <Button key={link.href} href={link.href} variant="secondary">
                        <ExternalLink size={16} />
                        {link.label}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Result</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
                {project.result ?? "Result details available in the case study sections below."}
              </p>
              {project.demoLinks?.length ? (
                <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                  {project.demoLinks.map((link) => (
                    <Button key={link.href} href={link.href} variant="secondary">
                      <ExternalLink size={16} />
                      {link.label}
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.9fr] sm:mt-6 sm:gap-6">
          <div className="space-y-4 sm:space-y-6">
            {project.caseStudySections?.map((section) => (
              <section key={section.title} className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl sm:p-6">
                <h2 className="text-xl font-semibold text-slate-900">{section.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">{section.content}</p>
              </section>
            ))}
          </div>
          <div className="space-y-4 sm:space-y-6">
            <section className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl sm:p-6">
              <h2 className="text-xl font-semibold text-slate-900">Project Overview</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">{project.fullDescription}</p>
            </section>
            {architectureSteps.length ? <ArchitectureFlow steps={architectureSteps} /> : null}
            {project.embedUrl ? (
              <section className="overflow-hidden rounded-2xl border border-white/70 bg-white/70 shadow-soft backdrop-blur-xl">
                <div className="border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
                  <h2 className="text-xl font-semibold text-slate-900">{project.embedTitle ?? "Prototype Preview"}</h2>
                  <p className="mt-1 text-sm text-slate-600">Embedded Figma prototype preview.</p>
                </div>
                <div className="aspect-[16/10] w-full bg-slate-100 sm:aspect-[16/9]">
                  <iframe
                    title={project.embedTitle ?? `${project.title} prototype`}
                    src={project.embedUrl}
                    className="h-full w-full"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </section>
            ) : null}
            <section className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl sm:p-6">
              <h2 className="text-xl font-semibold text-slate-900">Key Features</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="mt-4 rounded-2xl border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl sm:mt-6 sm:p-6">
          <h2 className="text-xl font-semibold text-slate-900">Related Projects</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3 sm:mt-4 sm:gap-4">
            {projects
              .filter((item) => item.slug !== project.slug)
              .slice(0, 3)
              .map((item) => (
                <a
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="rounded-xl border border-slate-200 bg-white/80 p-3 transition hover:border-slate-300 hover:bg-white sm:p-4"
                >
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500">{item.subtitle}</p>
                </a>
              ))}
          </div>
        </section>

        <section className="mt-4 rounded-[2rem] border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur-xl sm:mt-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Contact CTA</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
            Interested in a role, internship, or collaboration? Reach out and let&apos;s discuss how I can help build reliable products, AI systems, and modern web applications.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
            <Button href={`mailto:${personalInfo.email}`}>Email Me</Button>
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
