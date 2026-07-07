import { personalInfo } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-14">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A builder who works across product, AI, and infrastructure."
          description={personalInfo.description}
        />
        <div className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
          <p className="text-sm leading-7 text-slate-600">
            I am a Computer and Multimedia Engineering Technology student at Politeknik Elektronika Negeri Surabaya with a strong focus on full-stack web development, artificial intelligence, and data-driven systems.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            My work focuses on building practical digital solutions, including AI-powered healthcare systems, full-stack web applications, frontend and mobile applications, local AI infrastructure, and on-premise AI workflows. I have experience working with Next.js, TypeScript, PostgreSQL, Ollama, VoltAgent, RAG, local LLM deployment, REST API, and infrastructure tools such as Proxmox VE, Ubuntu Linux, Nginx, PM2, Git, and GitHub.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Beyond development, I also have experience as a project leader, managing task distribution, development flow, team coordination, feature implementation planning, and system evaluation.
          </p>
        </div>
      </div>
    </section>
  );
}
