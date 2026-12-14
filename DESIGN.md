# DESIGN.md — Portfolio Redesign

> Design direction: Liquid Minimalism | Technical precision, fluid interactions.
> Target repository: `wholelottarido/portfolioridho` | Revision 1.1 | 14 December 2026

> Working branch: `redesign/liquid-minimalism` | Keep the current production design intact until approval.

## 1. Design intent

Redesign the existing Ridho Muhammad Dafi portfolio as a compact, contemporary, information-first personal website for a Fullstack & AI Developer. Treat it as a polished personal engineering publication, not a SaaS landing page, dashboard, desktop simulator, or 3D experience.

The primary reference is [Baichu](https://www.baichu.dev/about): monochrome hierarchy, architectural borders, compact profile, organized skills, readable project lists, and restrained personal branding. The interaction reference is [Liquid Glass UI](https://liquidglass.onemorethink.dev/). Borrow principles, not proprietary assets, distinctive symbols, source code, or an exact composition. Create a separate visual identity for Ridho.

Design balance: approximately 85% technical minimalism and 15% liquid-glass interaction. This is an art-direction heuristic, not a measured screen-area requirement.

**Core rule: solid content, liquid interface.** The projects and their evidence are the main attraction.

## 2. Visual system

Use semantic tokens, implemented centrally with CSS variables and mapped to Tailwind utilities. Proposed starting values (not sampled CSS from the reference):

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--background` | #FFFFFF | #09090B | Page |
| `--surface` | #F4F4F5 | #18181B | Quiet inset surfaces |
| `--foreground` | #18181B | #FAFAFA | Titles and body |
| `--muted-foreground` | #52525B | #A1A1AA | Secondary copy |
| `--border` | #D4D4D8 | #3F3F46 | Structural rules |
| `--divider` | #E4E4E7 | #27272A | Interior separators |
| `--focus` | #52525B | #D4D4D8 | Visible keyboard focus |

Keep the default palette neutral; project logos and screenshots may retain authentic colors. Verify contrast in both themes, especially text on glass. Do not add decorative gradients, neon, glowing cards, or colored backgrounds to every section.

### Typography

- Geist Sans (or the existing suitable local sans if migration is unnecessary); Geist Mono for metadata, dates, technical labels and code.
- Use `next/font` or local licensed fonts. Avoid duplicate font payloads.
- Body: 15–16px, line height 1.6–1.7; metadata: 12–13px, line height 1.5; section title: 18–22px, weight 550–650; profile title: 28–36px, weight 600–700. Responsive values may use `clamp()`.
- Use comfortable line length (~65–75 characters for long prose), meaningful heading hierarchy and sentence-case labels. Avoid excessive uppercase.

### Grid and spacing

- Centered reading frame, suggested max-width 880px (acceptable 800–960px), mobile width 100% with 16px safe horizontal padding.
- Use a single continuous vertical composition; desktop may use a 12-column underlying grid, but the main reading flow is single-column.
- Spacing scale 4/8/12/16/24/32/48/64px; sections 24–32px vertical padding; project rows 16–24px; 1px rules between sections.
- Structural panels: radius 0–6px. Glass controls: capsule/rounded geometry. Avoid a page composed of disconnected rounded cards.
- Optional sparse diagonal hatch bands, registration marks or technical grid around banner/footer only. Decorative patterns must be low contrast, non-interactive and `aria-hidden`. Never place dense patterns beneath body text.

## 3. Home page composition

The root `/` is the usable portfolio; no mandatory entrance screen. A small custom typographic signature or banner provides the personal identity. Keep identity and projects accessible immediately; do not hide the portfolio behind a symbol or loading animation.

```text
┌────────────────────── centered reading frame ──────────────────────┐
│ RD.                        Work   About   [search] [theme]         │
├───────────────────────────────────────────────────────────────────┤
│ minimal signature / monogram                       subtle pattern │
├───────────────────────────────────────────────────────────────────┤
│ Ridho Muhammad Dafi                                                │
│ Fullstack & AI Developer                                          │
│ Short positioning statement                                       │
│ [Resume] [GitHub] [LinkedIn] [Contact]                              │
├───────────────────────────────────────────────────────────────────┤
│ Selected Work                         [All | AI | Web | Design]   │
│ project mark  Name · category · year                    ↗ Details  │
│               Problem/solution · role · technologies               │
│ ...                                                               │
├───────────────────────────────────────────────────────────────────┤
│ About / Experience / Technical expertise                          │
│ Compact chronological entries and grouped skills                  │
├───────────────────────────────────────────────────────────────────┤
│ Education / Leadership / Patent & certification (if verified)     │
├───────────────────────────────────────────────────────────────────┤
│ Contact / professional links                                       │
│ Minimal footer / custom wordmark                                  │
└───────────────────────────────────────────────────────────────────┘
```

Suggested English profile copy: “I build fullstack applications, AI agents, and automation systems, with a focus on reliable software and practical AI integration.” Confirm final bio against existing content and current CV. Do not silently change educational/employment status.

### Header and identity

Compact sticky navigation, with a single glass capsule for primary controls if suitable. Monogram/wordmark stays crisp. Include a visible Projects/Work link and direct Resume access. Mobile uses a short navigation or accessible menu; no desktop-only interactions. Do not reproduce Baichu's calligraphy or Bagua symbolism.

### Selected work

Replace visually dominant carousel/card treatment with a scannable vertical list. On desktop, a small project mark/thumbnail on the left, text in the middle, clear case-study link on the right; on mobile, stack as needed. Optional one larger thumbnail for a featured case study; not every row needs imagery. Row shows title, one or two lines of value, contribution/role, category and a few actual stack labels. Additional features and full stack belong in details. Filter must not hide content by default. Avoid duplicated carousel clones in the accessibility tree.

Project artwork: reuse existing approved screenshots/logos; neutral placeholders only during development, never shipped as genuine product screenshots. No fake analytics panels. No stock photos as evidence.

### Experience and skills

Use chronological entries with role, company, dates, concise impact and optional disclosure for additional bullets. Group skills by Fullstack, AI & Automation, Infrastructure, Database, and Design/Other where supported by the source. Use text or small icons with accessible labels; do not use progress bars or invented proficiency scores. Keep education/leadership and patent information compact; clearly label pending status.

### Project details

A readable article layout: breadcrumb/back link, title, brief summary, role, dates/status, stack, approved screenshot, problem, solution, individual contributions, architecture/workflow where relevant, results with methodology, limitations, and demo/source links if permitted. Use small diagrams only when they clarify a system. Use semantic tables, code blocks, and captions. No full-page glass overlay or invented metrics.

## 4. Liquid Glass design rules

Reference: [official installation](https://liquidglass.onemorethink.dev/docs/installation), [component catalog](https://liquidglass.onemorethink.dev/), [llms.txt](https://liquidglass.onemorethink.dev/llms.txt).

| Surface | Treatment |
|---|---|
| Navigation capsule | Liquid glass, if readability/performance pass |
| Project filter | Liquid glass tabs / selected indicator |
| Theme switch | Glass switch or accessible icon toggle |
| Search / command palette | Glass dialog shell only; solid readable results |
| Mobile overflow menu | Selective glass, solid fallback |
| Resume / social actions | Plain or a small glass button group; do not turn every link into a pill |
| Project rows, experience, body, screenshots | Solid background |
| Background, long articles, footer | Solid; no full-page glass |
| Optional AI assistant | Glass trigger only; not in launch scope |

Use authentic library effects where supported, not CSS blur pretending to be WebGL refraction. CSS fallback is intentional and must remain functional. Start with navigation and tabs only; add another glass surface only if justified. Avoid nested glass and multiple independent renderers. Keep glass text contrast stable on scroll and both themes. Refraction must not distort the text or essential content itself. If a plain background makes refraction subtle, accept subtlety; do not add distracting wallpaper just to showcase it.

## 5. Motion and interaction

Reuse existing Framer Motion where helpful; native CSS for simple hover/focus. Suggested duration: 120–180ms hover/focus, 180–240ms filter/menu, 220–300ms route transitions. Favor opacity and tiny (2–6px) transforms; no bouncing, scroll hijacking, parallax, cursor trails or mandatory intro. Avoid hiding critical text until animation runs. `prefers-reduced-motion` disables ornamental transforms and WebGL motion, retaining every action. Keyboard interaction and visible focus must match pointer access.

## 6. Responsive and accessibility checks

Test widths 320, 375/390, 768, 1024, 1440px; no unintended horizontal overflow. Keep touch controls around 44px, minimum WCAG 2.2 AA target size rules; semantic nav/main/footer; one H1 per page; accessible tabs, dialogs and menu; keyboard dismissal, focus restoration, skip link. Do not use color alone to communicate state. Verify normal text contrast >=4.5:1 and large text >=3:1; test actual composited glass backgrounds.

## 7. Anti-patterns / approval criteria

Reject generic AI-generated landing page aesthetics: giant marketing hero, gradients everywhere, bento grid as default, fake terminal, skill percentages, perpetual motion, decorative dashboard widgets, unnecessary illustrations, full-page glass. Reject exact clones of reference branding. Prefer actual content over decorative emptiness. The design passes if a visitor can identify the developer, locate real work and CV, and understand role/contribution without interacting with any animation. Compare screenshots against this brief and references; refine layout before adding effects.


## 8. Design review and branch preview

Implement this design only on `redesign/liquid-minimalism`, using the Git workflow in `AGENTS.md`. The current production portfolio is the visual regression baseline; do not alter its branch or deployment during redesign. Compare baseline and redesigned home, project detail and mobile screenshots under consistent viewport and theme conditions. Review the solid design first, then the Liquid Glass integration and fallback, in both light and dark modes. Use a local or authorized isolated branch preview, never production as a design-testing environment. Record visual decisions and unresolved issues in `docs/redesign-status.md`. The owner reviews the final design before any authorized merge or production promotion. A preview URL is not proof of approval or release.
