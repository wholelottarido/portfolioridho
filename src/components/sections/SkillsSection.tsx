import type { CSSProperties } from "react";
import { BookOpenText, Bot, Braces, Component, FileSpreadsheet, MessageSquareText, ScanText, Workflow, type LucideIcon } from "lucide-react";
import { skills } from "@/lib/portfolio-data";
import { techIcons, type TechIconKey } from "@/lib/tech-icons";
import { SectionFrame } from "@/components/ui/SectionFrame";
import { TechGrid } from "@/components/sections/TechGrid";

type Cell = { label: string; icon?: TechIconKey; glyph?: LucideIcon };

/**
 * How each CV skill is drawn. Every item from `skills` stays in the grid; items without a
 * brand mark (concepts such as RAG) use a neutral line icon and keep their full CV wording.
 */
const cellsFor: Record<string, Cell[]> = {
  TypeScript: [{ label: "TypeScript", icon: "typescript" }],
  JavaScript: [{ label: "JavaScript", icon: "javascript" }],
  Python: [{ label: "Python", icon: "python" }],
  "HTML5/CSS3": [
    { label: "HTML5", icon: "html5" },
    { label: "CSS3", icon: "css" }
  ],
  Dart: [{ label: "Dart", icon: "dart" }],
  "Retrieval-Augmented Generation (RAG)": [{ label: "Retrieval-Augmented Generation (RAG)", glyph: BookOpenText }],
  "Local LLM Deployment (Ollama, Llama 3.2)": [
    { label: "Local LLM Deployment: Ollama", icon: "ollama" },
    { label: "Local LLM Deployment: Llama 3.2", icon: "meta" }
  ],
  "Autonomous AI Agents (VoltAgent)": [{ label: "Autonomous AI Agents (VoltAgent)", glyph: Bot }],
  "Computer Vision (YOLO, OpenCV)": [
    { label: "Computer Vision: YOLO", icon: "yolo" },
    { label: "Computer Vision: OpenCV", icon: "opencv" }
  ],
  "Natural Language Processing (NLP)": [{ label: "Natural Language Processing (NLP)", glyph: MessageSquareText }],
  "OCR & PDF Processing": [{ label: "OCR & PDF Processing", glyph: ScanText }],
  "React.js": [{ label: "React.js", icon: "react" }],
  "Next.js": [{ label: "Next.js", icon: "nextjs" }],
  "Vite.js": [{ label: "Vite.js", icon: "vite" }],
  "Tailwind CSS": [{ label: "Tailwind CSS", icon: "tailwindcss" }],
  Flutter: [{ label: "Flutter", icon: "flutter" }],
  Figma: [{ label: "Figma", icon: "figma" }],
  "Component-driven UI": [{ label: "Component-driven UI", glyph: Component }],
  "Node.js": [{ label: "Node.js", icon: "nodejs" }],
  Express: [{ label: "Express", icon: "express" }],
  PostgreSQL: [{ label: "PostgreSQL", icon: "postgresql" }],
  MySQL: [{ label: "MySQL", icon: "mysql" }],
  SQLite: [{ label: "SQLite", icon: "sqlite" }],
  LibSQL: [{ label: "LibSQL", icon: "turso" }],
  PapaParse: [{ label: "PapaParse", glyph: FileSpreadsheet }],
  "REST API": [{ label: "REST API", glyph: Braces }],
  "Proxmox VE": [{ label: "Proxmox VE", icon: "proxmox" }],
  "Ubuntu Linux": [{ label: "Ubuntu Linux", icon: "ubuntu" }],
  "Git/GitHub": [
    { label: "Git", icon: "git" },
    { label: "GitHub", icon: "github" }
  ],
  "WhatsApp Bot Integration (Baileys)": [{ label: "WhatsApp Bot Integration (Baileys)", icon: "whatsapp" }],
  "Workflow Automation": [{ label: "Workflow Automation", glyph: Workflow }]
};

/** Brand colours too dark to read on the dark theme switch to the foreground colour there. */
function isVeryDark(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.18;
}

function TechCell({ cell, first }: { cell: Cell; first: boolean }) {
  const icon = cell.icon ? techIcons[cell.icon] : undefined;
  const Glyph = cell.glyph;
  return (
    <li
      data-tech=""
      tabIndex={first ? 0 : -1}
      data-dark-brand={icon && isVeryDark(icon.hex) ? "" : undefined}
      style={icon ? ({ "--brand": icon.hex } as CSSProperties) : undefined}
      className="tech-cell group relative flex min-h-14 items-center justify-center bg-background shadow-[inset_-1px_-1px_0_var(--divider)] focus-visible:z-10 focus-visible:-outline-offset-2 sm:min-h-16"
    >
      <span className="tech-logo flex size-10 items-center justify-center rounded-lg bg-surface">
        {icon ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-mark size-6">
            <path d={icon.path} />
          </svg>
        ) : Glyph ? (
          <Glyph size={22} strokeWidth={1.75} aria-hidden="true" />
        ) : null}
      </span>
      <span className="sr-only">{cell.label}</span>
      {/* Visible name on hover or keyboard focus. */}
      <span aria-hidden="true" className="tech-tip">
        {cell.label}
      </span>
    </li>
  );
}

/** Logo grid in the CV's groups; grey at rest, brand colour and a name label on hover or focus. */
export function SkillsSection() {
  let firstCell = true;
  return (
    <SectionFrame id="skills" title="Tech Stack">
      <TechGrid>
        <dl>
          {skills.map((group, index) => (
            <div key={group.category} className="grid border-b border-divider last:border-b-0 sm:grid-cols-[14rem_1fr]">
              <dt className="flex gap-3 border-b border-dashed border-border px-4 py-3 text-sm font-medium sm:border-b-0 sm:border-r sm:px-6 sm:py-5">
                <span className="meta shrink-0">{String(index + 1).padStart(2, "0")}</span>
                {group.category}
              </dt>
              <dd className="min-w-0 self-stretch">
                <ul aria-label={group.category} className="hatch -mb-px -mr-px grid h-[calc(100%+1px)] auto-rows-fr grid-cols-4 min-[480px]:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
                  {group.items.flatMap((item) =>
                    (cellsFor[item] ?? [{ label: item }]).map((cell) => {
                      const first = firstCell;
                      firstCell = false;
                      return <TechCell key={cell.label} cell={cell} first={first} />;
                    })
                  )}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </TechGrid>
    </SectionFrame>
  );
}
