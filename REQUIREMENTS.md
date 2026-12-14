# REQUIREMENTS.md — Existing Portfolio Redesign

> Target: `wholelottarido/portfolioridho` | Revision 1.1 | 14 December 2026
> Companion: `DESIGN.md` (visual rules), `AGENTS.md` (implementation workflow).

## 1. Objective and boundaries

Refactor the existing website into a modern, minimalist, clear portfolio for a Fullstack & AI Developer. This is an in-place redesign with content migration and incremental UI improvements, not a greenfield rebuild. Preserve working routes, case studies, assets, CV, meaningful links and deployment behavior. Prefer recruiter-friendly English content, matching the existing site; no mandatory bilingual system.

Repository: https://github.com/wholelottarido/portfolioridho
Current deployment: https://portfolioridho-sandy.vercel.app/
Design references: https://www.baichu.dev/ and https://www.baichu.dev/about
Glass reference: https://liquidglass.onemorethink.dev/

### Git isolation and release contract

| Branch / environment | Contract |
|---|---|
| `main` (expected production base) | Preserve current portfolio; verify actual production branch before development. No direct redesign commits or pushes. |
| `redesign/liquid-minimalism` | Required working branch for all redesign code, dependency migrations and Markdown specifications. |
| Vercel Preview | Isolated non-production review environment for the redesign branch, when configured and authorized. |
| Production | Only after P0 verification, visual review, owner approval, and an authorized PR merge/promotion. |

The coding agent must follow the safe branch creation/reuse procedure in `AGENTS.md` before making implementation changes. Preserve unrelated work, record the verified base SHA and current branch, and keep phase changes reviewable. Do not automatically push, merge, force-push, delete branches or change production settings. A remote push or PR creation requires explicit authorization. If branch isolation is blocked, document it and do not continue editing on the production branch.

## 2. Observed baseline and audit gaps

Public GitHub root on `main` lists `src/`, `public/`, `package.json`, `package-lock.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `tsconfig.json`. Public manifest declares the following ranges (not exact lockfile versions):

| Dependency | Declared range | Target action |
|---|---|---|
| Next.js | ^15.1.4 | Keep architecture; verify resolved version/security and supported release |
| React / React DOM | ^19.0.0 | Keep compatible React 19 pair |
| TypeScript | ^5.7.2 | Keep |
| Tailwind CSS | ^3.4.17 | Migrate to v4 for official glass integration |
| Framer Motion | ^11.11.17 | Reuse; avoid adding a second animation engine |
| Lucide React | ^0.446.0 | Reuse |
| PostCSS / Autoprefixer | ^8.4.49 / ^10.4.21 | Review v4 pipeline and remove only verified obsolete config |

Manifest scripts: `dev: next dev`, `build: next build`, `start: next start`, `lint: next lint`. Verify whether lint is actually runnable; no explicit ESLint dependency is listed. Inspect lockfile, config, runtime version and scripts locally before any changes. Do not claim current baseline builds until tested.

Source directories could not be enumerated in this review and a local clone was blocked by network resolution. The public deployment text and GitHub manifest were accessible. Actual source layout, route slugs, asset filenames, component names and deployment config must be discovered locally. All component names below are proposals, not claims about existing files.

## 3. Content inventory and migration contract

The public site contains Home, Projects, About, Experience, Skills and Contact navigation; it also includes Education, Organization/Leadership and Patent/Certification. Preserve these as meaningful content even if presentation/navigation changes. The public page repeats its featured project sequence in extracted text; inspect whether the carousel duplicates DOM items before replacing it.

| Existing project | Category | Preserve |
|---|---|---|
| DARSI Nurse | AI / Healthcare | Existing case study, demo, role, actual workflow and stack |
| SapaDARSI & SapaBidan | AI / Healthcare | Existing case study and both demo links |
| Abadi Jaya Film | Fullstack / Web | Existing case study, live site, warranty validation contribution |
| Calmify | UI/UX Design | Existing case study and Figma link |
| Kaki Lima | UI/UX Design | Existing case study and Figma link |

Preserve experience entries (freelance, DARSI research leadership, PT Landas Pacu Inovasi Indonesia, PT Otak Kanan), existing education and leadership information, and pending patent description with its exact status, subject to owner review. Existing public bio describes the owner as a student; education/employment/availability may be outdated. Do not change to graduate, award new qualifications, claim jobs or change dates until current CV/owner confirms. Do not re-publish unnecessary personal contact details; retain approved professional contact methods and confirm phone/WhatsApp and CV contents before release. Never invent testimonials, certifications, metrics, project results or demo URLs.

### Candidate additions (not automatic public content)

- Ratu AI: enterprise agent/automation and integration case study only if cleared for publication.
- LLM Inference Gateway: GPU serving / routing infrastructure; clarify relationship to other work, no duplicate claims.
- Novara: event registration/payment platform; describe only implemented functionality and accurate status.

Collect verified title, status, dates, role, public description, stack, evidence, and permission for each. Use generic sanitized descriptions or omit where necessary. Do not expose medical data, employer documents, model credentials, internal infrastructure details, proprietary prompts, or confidential screenshots. Metrics require source, scope and methodology; benchmark data must be marked historical, not live telemetry.

## 4. Information architecture

| Route | Priority | Behavior |
|---|---|---|
| `/` | P0 | Complete, useful home: profile, work, about, experience, skills, education/leadership/patent as appropriate, contact |
| Existing project detail routes | P0 | Keep URLs and render redesigned case study; discover exact slugs |
| `/projects` | P1 | Optional dedicated index when justified by project count; homepage filter remains usable |
| `/about` | P1 | Optional expanded profile or redirect; do not duplicate content unnecessarily |
| `/notes` and detail routes | P2 | Technical writing only when real content exists |
| `/uses`, `/lab`, `/changelog` | P2 | Optional after core redesign; no placeholder pages |

Keep existing anchor IDs (or compatibility anchors/redirects), direct links and browser history working. If route consolidation is required, create tested redirects and update canonical metadata. No compulsory intro page.

## 5. Functional requirements

| ID | Priority | Requirement / acceptance |
|---|---|---|
| FR-01 | P0 | Home presents role, concise bio, actual selected work and a clear CV action. All information works without animation. |
| FR-02 | P0 | Five existing projects remain discoverable. Each has a real case-study link and preserves approved demo/source links. |
| FR-03 | P0 | Category filter: All, AI & Automation, Web, Design; Infra can appear when populated. All default; keyboard/touch accessible; explicit empty state if needed. Use stable IDs; no duplicate rows. |
| FR-04 | P0 | Experience, skills, education, leadership and patent content migrate without factual changes unless confirmed. |
| FR-05 | P0 | Light/dark/system themes persist across reload; no hydration errors or unreadable flash. Use existing solution if present, otherwise a small compatible theme library such as next-themes. |
| FR-06 | P0 | Responsive navigation with valid links and active state. CV download and approved external links work. |
| FR-07 | P0 | Official Liquid Glass integration in at least one appropriate control when compatible; functional non-WebGL and reduced-motion fallback. Core navigation and content must never depend on WebGL. |
| FR-08 | P0 | Case studies use consistent semantic layout with existing source content, images, role, stack, features and relevant outcomes. |
| FR-09 | P1 | Optional accessible command palette (Ctrl/Cmd+K) searches public pages/projects locally, restores focus and supports Escape; omit if scope/performance suffers. |
| FR-10 | P1 | Optional verified new projects and compact experience updates; require owner confirmation of facts and publication permission. |
| FR-11 | P2 | Notes, uses, changelog, GitHub contributions or AI playground only as separate approved work; no backend/API dependency for launch. |

P0 = required for release, P1 = enhancement after P0, P2 = deferred. If true WebGL integration is blocked, report FR-07 as incomplete and retain fallback preview; do not mislabel CSS as the completed glass feature.

## 6. Architecture and implementation

Keep Next.js and the existing router, TypeScript, npm lockfile, deployment, and source structure. Inspect before reorganizing. Prefer server-rendered static content and narrow client islands for filters, themes, search and glass. Store project/experience/skill data centrally as typed data or reuse existing data model; do not duplicate content across views. MDX is optional for future articles only. No new database, auth, analytics, AI API, payment or backend just for redesign.

Proposed boundaries (adapt to repo conventions): `SiteHeader`, `ProfileSection`, `SectionFrame`, `ProjectList`, `ProjectFilter`, `ProjectRow`, `ExperienceList`, `SkillGroups`, `CaseStudyLayout`, `SiteFooter`, `ThemeToggle`, `GlassControls`. Keep wrappers thin; vendored glass code isolated. Use existing assets, metadata, and aliases where practical.

### Tailwind and Liquid Glass compatibility gate

Official glass docs currently list React 19, Next.js 15+ and Tailwind v4 with `@/` alias. The library page identifies v3.4 Beta; re-check actual supported versions at implementation time. See https://liquidglass.onemorethink.dev/docs/installation and https://tailwindcss.com/docs/upgrade-guide.

1. Establish baseline from `npm ci` and the existing build/type/lint scripts. Record results and actual versions. Check supported Node/runtime and target browser support.
2. In an isolated change, migrate Tailwind 3 -> 4 using official migration guidance. Verify PostCSS plugin (`@tailwindcss/postcss` where appropriate), CSS entrypoint, custom theme tokens, content detection, legacy configuration, plugins, dark-mode selector, and existing responsive utilities. Do not blindly delete config; preserve behavior or explicitly migrate it. Tailwind v4 browser baseline must be considered; verify fallback for unsupported browsers or document limitations.
3. Verify shadcn CLI config/alias if required; inspect registry and file changes, avoid overwriting existing components. Install selected components or official bundle as documented:

```bash
npx shadcn@latest add https://liquidglass.onemorethink.dev/r/liquid-glass.json
```

This is a registry-copy command, not proof that an npm package exists. Use an approved, reviewed version/snapshot if possible and track copied files/license notices. Read actual component exports/API; do not invent component names or props. See https://liquidglass.onemorethink.dev/llms.txt. Integrate a single shared renderer according to upstream docs. Keep client boundaries compatible with SSR; no `window`/WebGL access during server rendering. Test WebGL failure, context loss where practical, mobile GPU, theme changes and reduced motion. If migration risks are substantial, stop at a working solid/fallback preview, explain the blocker, and isolate the glass spike; do not silently downgrade the intended effect.

## 7. Non-functional requirements

- Accessibility: WCAG 2.2 AA target; keyboard navigation, labels, focus restoration, contrast, reduced motion; no hover-only functionality. Test automated accessibility plus manual keyboard checks.
- Performance: keep content server-rendered and minimize client bundles. Lazy-load non-critical visuals; use optimized images with dimensions and responsive sizing; prevent layout shift. Targets (not guarantees): LCP <=2.5s, CLS <=0.1, INP <=200ms at p75 field data when available. Use repeatable lab tests and report baseline vs redesigned results; Lighthouse mobile performance >=90 is a stretch target under controlled conditions, not a fabricated result. If WebGL harms usability, simplify glass surfaces.
- SEO: meaningful title, description, OG metadata, canonical URL using verified domain, indexable main/project content, valid internal links. Preserve existing sitemap/robots where present; add if useful. No fake schema data.
- Security/privacy: no secrets in repo/client; no unnecessary third-party trackers, forms or live internal integrations. External links safe; review public assets and CV before publication. Use approved redacted material only.
- Maintainability: no duplicated theme tokens, minimal dependencies, no unrelated rewrite, no dead UI or unfinished placeholders.

## 8. Test matrix and release criteria

| Test | Expected |
|---|---|
| Install/build/typecheck | Clean or documented pre-existing failure; no new errors |
| Lint | Real configured lint command passes; do not report skipped as pass |
| Home + each existing case study | Loads, navigates, back works; content preserved |
| CV + demo + socials | Correct destination, no fabricated or broken link; report inaccessible links |
| Category filter | Accurate items, All restores list, keyboard works |
| Theme | Light/dark/system, reload persistence, no hydration error |
| Responsive | 320/375/390/768/1024/1440px, no accidental overflow |
| Glass enabled/disabled | Same controls usable; visual refraction verified on supported browser |
| Reduced motion | No unnecessary motion; identical functionality |
| Accessibility | Keyboard, focus, dialog, headings, screen-reader labels, contrast |
| Regression | Baseline comparison, no removed case studies/assets/anchors without approval |
| Git isolation | Required redesign branch confirmed; base and HEAD recorded; no direct production-branch redesign commits; preview verified as non-production if available |

Capture screenshots of home top/work section, mobile home, representative AI/web case studies, both themes and fallback. Use real browser tools if available; explicitly report untested items. Review on `redesign/liquid-minimalism` using a local or authorized branch preview first; prepare a PR to the verified production branch. Push, PR creation, production deployment and merge require owner authorization. Release requires P0 acceptance and recorded checks; P1/P2 do not delay a clean MVP.

## 9. Sources and review limitations

- Public manifest: https://github.com/wholelottarido/portfolioridho/blob/main/package.json
- Existing site: https://portfolioridho-sandy.vercel.app/
- Baichu: https://www.baichu.dev/about
- Glass installation and behavior: https://liquidglass.onemorethink.dev/docs/installation

Observed facts were taken from public pages on 14 Dec 2026. No local source audit, dependency install, screenshots, build, or runtime tests have been completed during preparation of this brief. The coding agent must perform them before implementation claims. Layout dimensions and design choices are proposed defaults; new projects and profile facts require validation.
