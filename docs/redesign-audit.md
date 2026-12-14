# Redesign audit — Phase 0

Recorded 14 Dec 2026 on Windows 11, Node v24.7.0, npm 11.21.0.

## Git

| Item | Value |
|---|---|
| Remote | `origin` → `https://github.com/wholelottarido/portfolioridho.git` |
| Remote default (production) branch | `main` (`git remote show origin` → HEAD branch: main) |
| Base commit | `fea02a728573d34102c65457dcc034c0c82fadbc` ("Initial portfolio commit"); local `main` = `origin/main`, 0/0 divergence |
| Working branch | `redesign/liquid-minimalism`, created locally from `main` with `git switch -c` |
| Other local branch | `master` (exists locally, not inspected further, untouched) |
| Vercel config | No `vercel.json` or `.vercel/` in the repo, so the production branch on Vercel cannot be verified from the checkout. Assumed to be `main` (Vercel default); must be confirmed in the Vercel dashboard before any preview/merge. |

### Pre-existing uncommitted work

The checkout on `main` held a large uncommitted revision (27 status entries) that predates this redesign:

- A Three.js scroll-stage experience (`src/components/motion/*`, `three` dependency), rewritten `Navbar`, `HeroSection`, `SkillsSection`, `globals.css` (+194 lines), `REVISION_NOTES.md` (Indonesian, 8 Oct 2026).
- A vendored Liquid Glass copy in `src/components/liquid-glass/` plus `components.json` (shadcn, style `base-nova`), and dependencies `@ui-sdk/core`, `@ui-sdk/react`, `@base-ui/react`, `shadcn`, `class-variance-authority`, `cn`, `tw-animate-css`.
- Playwright tests in `tests/*.cjs`, `@playwright/test`.
- `public/cv.pdf` **deleted** and replaced by `public/CV - Ridho Muhammad Dafi (4).pdf`, while `personalInfo.cvPath` is still `/cv.pdf`, so the CV link is broken in that worktree.
- Untracked tooling: `.agents/`, `.claude/skills/liquid-glass`, `skills-lock.json` (third-party agent skill); left untracked and unchanged.
- The specification files arrived as `AGENTS (2).md` and `DESIGN (1).md`; canonical copies `AGENTS.md`/`DESIGN.md` were committed, originals left untracked and unchanged.

Handling: nothing was stashed, reset or discarded. The work was committed verbatim as `7539e7f chore: snapshot pre-existing local work before redesign` on the redesign branch only, so it is recoverable by hash. The 3D scene conflicts with DESIGN.md §7 / AGENTS.md §2 ("no 3D scene") and is superseded in Phase 2.

## Baseline (pristine `main` in a separate worktree)

| Command | Result |
|---|---|
| `npm ci` | Pass. 108 packages. `npm audit` reports 8 vulnerabilities (2 moderate, 5 high, 1 critical); production-only: postcss (bundled in next), sharp, source-map-js; all "fix available". Not changed in Phase 0. |
| `npm run build` | Pass. 9 static pages: `/`, `/_not-found`, 5 × `/projects/[slug]` (SSG). `/` 5.17 kB, first load 108 kB; shared 102 kB. |
| `npx --no-install tsc --noEmit` | Pass. |
| `npm run lint` | **Not configured.** `next lint` opens an interactive ESLint setup prompt (no ESLint dependency or config) and is deprecated in Next 15.5. Exit 1. |
| Browser checks (`node tests/redesign-screens.cjs http://127.0.0.1:3100 artifacts/redesign/baseline`) | Home: 0 px horizontal overflow at 320/375/390/768/1024/1440 in both colour schemes; exactly one `h1`. One 404 resource on the first page load (URL not captured; most likely `/favicon.ico`, since main has no icon). All five project routes return 200 but have **zero `h1`** (heading is an `h2` via `SectionHeading`). Screenshots in `artifacts/redesign/baseline/` (git-ignored). |

Resolved versions (lockfile): next 15.5.20, react/react-dom 19.2.7, typescript 5.9.3, tailwindcss 3.4.19, framer-motion 11.18.2, lucide-react 0.446.0. The site has no dark mode on main (light only).

## Source map (main)

- Router: App Router. `src/app/layout.tsx` (metadata, `Navbar`, `<main>`, `Footer`), `src/app/page.tsx` (section composition), `src/app/projects/[slug]/page.tsx` (case study, `generateStaticParams`).
- Single data source: `src/lib/portfolio-data.ts`, typed: `personalInfo`, `navLinks`, `projects`, `experiences`, `skills`, `education`, `organizations`, `patents`, `socialLinks`.
- Sections: `src/components/sections/*` (Hero, FeaturedProjects + ProjectCarousel, About, Experience, Skills, Education, Organization, Patent, Contact). UI: `src/components/ui/*` (Button, ProjectCard, SectionHeading, SkillBadge, TechStack, ArchitectureFlow, ExperienceTimeline).
- Styling: Tailwind 3 via `tailwind.config.ts` (custom `bg/panel/line/muted/accent` colours, `shadow-soft`, `radial-glow`), `postcss.config.mjs` (tailwindcss + autoprefixer), `src/app/globals.css`.
- Fonts: none loaded (system stack). No theme system. No sitemap/robots. OG metadata uses placeholder `https://example.com`.
- No `next.config` redirects; `next.config.mjs` is minimal.

## Content inventory (must be preserved)

| Item | Detail |
|---|---|
| Routes | `/`, `/projects/darsi-nurse`, `/projects/sapadarsi-sapabidan`, `/projects/abadi-jaya-film`, `/projects/calmify`, `/projects/kaki-lima`, `/cv.pdf` |
| Anchors | `#home`, `#projects`, `#about`, `#experience`, `#skills`, `#education`, `#contact` (plus organization/patent sections) |
| Projects | DARSI Nurse (YouTube demo), SapaDARSI & SapaBidan (two YouTube demos), Abadi Jaya Film (live site), Calmify (Figma prototype + embed), Kaki Lima (Figma prototype + embed) |
| Experience | Freelance full-stack (2023–Present); AI Researcher & Project Leader, Human Centric Multimedia Laboratory (Aug 2025–Present); AI & Infrastructure Engineer, PT Landas Pacu Inovasi Indonesia (Aug 2025–Jan 2026); Front-End & UI/UX, PT Otak Kanan (Jan–May 2025) |
| Education | PENS, B.A.Sc. Computer, Multimedia Engineering Technology, 2022–Present, GPA 3.7/4.0 |
| Leadership | Head of PSDM, HIMA MMB PENS, Oct 2024–Nov 2025 |
| Patent | Automatic digital form filling via voice transcription + LLMs, status **Pending**, 2025 |
| Links | LinkedIn, GitHub, email, CV, public phone (`showPublicPhone: true`) |

### Data observations (not changed; need owner review)

- SapaBidan demo uses the same YouTube URL as the DARSI Nurse demo (`youtu.be/l5EpjDPgvjk`). Possibly a copy error.
- No project screenshots or logos exist in `public/`; project rows will use typographic marks, not fake imagery.
- Bio says "student" and education "2022 – Present"; left as is per REQUIREMENTS §3.
- A personal phone number is published. Kept, but flagged for privacy review before release.

## Migration plan and risks

1. Phase 1: Tailwind 3 → 4 (`@tailwindcss/postcss`, CSS-first `@theme`), semantic tokens, Geist via `next/font` (the `geist` package), light/dark/system theme, header/footer. Risk: v4 requires Safari 16.4+/Chrome 111+/Firefox 128+; older browsers degrade.
2. Phase 2: replace the carousel and the 3D scroll stage with a vertical project list and filter; redesign the case-study template (adds the missing `h1`); restore `/cv.pdf`.
3. Phase 3: verify the vendored Liquid Glass copy against the official registry/llms.txt; integrate on nav + project filter only, with fallback.
4. Phase 4: acceptance matrix, screenshots, lab performance comparison.

Dependency risks: the snapshot added several packages (`three`, `shadcn` as a runtime dependency, `cn`, `@base-ui/react`, …) that may be unused after the redesign; each is reviewed and removed only if verified unused.
