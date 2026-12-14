"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { Briefcase, Compass, FolderGit2, Layers } from "lucide-react";
import { GlassSearch, type GlassSearchItem, type GlassSearchLayer } from "@/components/liquid-glass/glass-search";
import { education, experiences, organizations, patents, personalInfo, projects, skills, socialLinks } from "@/lib/portfolio-data";

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

/** Where a result goes: a route, an anchor on the home page, a download or an external page. */
type Target = { href: string; download?: boolean; external?: boolean };

function buildLayers() {
  const targets = new Map<string, Target>();
  const add = (layer: string, item: GlassSearchItem, target: Target) => {
    targets.set(`${layer}:${item.value}`, target);
    return item;
  };

  const layers: GlassSearchLayer[] = [
    {
      value: "projects",
      label: "Projects",
      icon: <FolderGit2 {...icon} />,
      items: projects.map((p) =>
        add(
          "projects",
          { value: p.slug, label: p.title, description: p.subtitle, keywords: [...p.techStack, p.role, p.category] },
          { href: `/projects/${p.slug}` }
        )
      )
    },
    {
      value: "experience",
      label: "Experience",
      icon: <Briefcase {...icon} />,
      items: [
        ...experiences.map((e, i) =>
          add(
            "experience",
            { value: `exp-${i}`, label: e.title, description: `${e.company} · ${e.period}`, keywords: [e.company, e.type, ...(e.tags ?? [])] },
            { href: "/#experience" }
          )
        ),
        ...organizations.map((o, i) =>
          add("experience", { value: `org-${i}`, label: o.title, description: `${o.organization} · ${o.period}`, keywords: ["organization", "HIMA"] }, { href: "/#organization" })
        ),
        add(
          "experience",
          { value: "education", label: education.institution, description: `${education.degree} · ${education.period}`, keywords: ["education", "PENS", "GPA"] },
          { href: "/#education" }
        ),
        ...patents.map((p, i) =>
          add("experience", { value: `patent-${i}`, label: p.name, description: `${p.title} · ${p.status} · ${p.year}`, keywords: ["patent", "STT", "LLM"] }, { href: "/#patent" })
        )
      ]
    },
    {
      value: "skills",
      label: "Tech Stack",
      icon: <Layers {...icon} />,
      items: skills.flatMap((group) =>
        group.items.map((item) => add("skills", { value: item, label: item, description: group.category }, { href: "/#skills" }))
      )
    },
    {
      value: "go",
      label: "Go to",
      icon: <Compass {...icon} />,
      items: [
        add("go", { value: "about", label: "About", keywords: ["profile", "bio"] }, { href: "/#about" }),
        add("go", { value: "experience", label: "Experience", keywords: ["work history", "jobs"] }, { href: "/#experience" }),
        add("go", { value: "projects", label: "Projects", keywords: ["work", "case studies"] }, { href: "/#projects" }),
        add("go", { value: "skills", label: "Tech Stack", keywords: ["skills"] }, { href: "/#skills" }),
        add("go", { value: "contact", label: "Contact", keywords: ["email", "phone", "whatsapp"] }, { href: "/#contact" }),
        add("go", { value: "cv", label: "Download CV", description: "PDF", keywords: ["resume", "cv"] }, { href: personalInfo.cvPath, download: true }),
        add("go", { value: "email", label: "Email", description: personalInfo.email, keywords: ["mail", "contact"] }, { href: `mailto:${personalInfo.email}` }),
        ...socialLinks
          .filter((link) => link.external)
          .map((link) => add("go", { value: link.label.toLowerCase(), label: link.label, description: link.href.replace(/^https:\/\/(www\.)?/, "") }, { href: link.href, external: true }))
      ]
    }
  ];

  return { layers, targets };
}

/** Site search over the CV content, in four layers. Choosing a result navigates. */
export default function GlassSearchInner({ focusOnMount }: { focusOnMount: boolean }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const { layers, targets } = useMemo(buildLayers, []);

  useEffect(() => {
    if (focusOnMount) root.current?.querySelector("input")?.focus();
  }, [focusOnMount]);

  const go = (item: GlassSearchItem, layer: GlassSearchLayer) => {
    const target = targets.get(`${layer.value}:${item.value}`);
    if (!target) return;
    if (target.external) {
      window.open(target.href, "_blank", "noopener,noreferrer");
    } else if (target.download || target.href.startsWith("mailto:")) {
      const a = document.createElement("a");
      a.href = target.href;
      if (target.download) a.download = "";
      a.click();
    } else if (target.href.startsWith("/#") && window.location.pathname === "/") {
      const el = document.getElementById(target.href.slice(2));
      history.replaceState(null, "", target.href.slice(1));
      el?.scrollIntoView({ block: "start" });
    } else {
      router.push(target.href as Route);
    }
  };

  return (
    <div ref={root} className="w-full max-w-lg">
      <GlassSearch
        label="Search projects, experience and skills"
        placeholder="Search projects, experience, skills…"
        layers={layers}
        limit={6}
        empty="No results"
        className="w-full"
        onAction={go}
      />
    </div>
  );
}
