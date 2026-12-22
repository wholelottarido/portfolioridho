# Redesign status

| Item | Value |
|---|---|
| Working branch | `redesign/liquid-minimalism`, first pushed to `origin` on 14 Dec 2026 at the owner's request |
| Base | `main` @ `fea02a728573d34102c65457dcc034c0c82fadbc` |
| Production branch | `main`, deployed by Vercel to https://portfolioridho-sandy.vercel.app |
| Push / PR / preview | `main` fast-forwarded with the owner's approval on 22 Dec 2026, first to `8491edd`, then to `c793dbf` (phase 9); both deployed by Vercel and checked live. No PR was opened. Phase 10 is committed on the redesign branch only; publishing it needs a new approval. |

## Phases

| Phase | Status | Notes |
|---|---|---|
| 0 — Inspect, branch, baseline | Done | See `docs/redesign-audit.md`. Pre-existing local work preserved in commit `7539e7f`. |
| 1 — Foundation | Done | Tailwind 3.4.19 → 4.3.5 (`@tailwindcss/postcss`, CSS-first `@theme`, `tailwind.config.ts` and autoprefixer removed). Semantic tokens per DESIGN.md §2, class-based dark variant. Geist Sans/Mono via `next/font`. Light/dark/system theme with pre-paint script (no new dependency). Sticky header (monogram, Work/About/Experience/Skills/Contact/Resume, active section, accessible mobile menu with Escape + focus return), ruled footer. ESLint 9 + `eslint-config-next` flat config; `npm run lint` now runs `eslint .` (the vendored glass copy and Node test scripts are ignored). Added `npm run typecheck`. Removed unused `tw-animate-css` and `shadcn` runtime deps; removed the cursor syntax trail (DESIGN §5). |
| 2 — Content-first redesign | Done | Home is one ruled single-column frame: signature band, profile (`#home`, only h1, Resume download, GitHub/LinkedIn/Contact), Selected work as a vertical list with an All / AI & Automation / Web / Design filter (radio group, arrow keys, live count, rows stay server-rendered and visible without JS), About, Experience (dates, role, company, highlights in `<details>`), Technical expertise (source groups, no scores), Education / Leadership / Patent (status shown as text), Contact (email, phone + WhatsApp still gated by `showPublicPhone`, profiles, CV). Case-study template rewritten as an article: breadcrumb, h1 (missing on main), role/stack/links, all source sections, numbered architecture flow, features, evaluation, Figma embed, related work, CTA; per-project `<title>`/description. Carousel, 3D scroll stage, letter-wave headings and old card/badge UI removed (recoverable from `fea02a7`/`7539e7f`); `three`, `@types/three`, `cn` uninstalled; `src/lib/utils.ts` restored to main's version. Scene-specific snapshot tests replaced by `tests/redesign-acceptance.cjs`. `/cv.pdf` restored from main. |
| 3 — Liquid Glass integration | **Integrated and on by default (owner decision, 14 Dec 2026); cold-start freeze accepted** | Read the official installation page and llms.txt (v3.4 Beta; React 19, Tailwind v4, `@/` alias; peers `@ui-sdk/core`/`@ui-sdk/react`; shadcn `@4.24.1`; MIT). The pre-existing 38-file copy was diffed against the live registry: code identical, but upstream header comments (including MIT attributions) had been stripped. Replaced with the verbatim `r/tabs.json` + `r/card.json` files (7), upstream LICENSE and `VENDOR.md` (commit, hashes, update procedure); 31 unused files removed. `@ui-sdk/*` pinned to the exact registry version; unused `@base-ui/react` and `class-variance-authority` removed. **Surface 1, the project filter:** `GlassTabs` (radiogroup, one tab stop, arrow keys); lens travel and refraction verified in WebGL Chromium. **Surface 2, the nav capsule: not glassed.** A sticky header is always on screen, so `GlassCard` would need `live` (a per-frame DOM repaint for the whole visit), or would show a stale backdrop. That fails the DESIGN §4 performance/readability gate. The header is solid, with no CSS blur imitating glass. **Blocker found in Phase 4:** GlassTabs compiles its lens shader synchronously; on a cold GPU shader cache this blocks the main thread for 7.3–7.8 s (see Performance). The owner chose to keep glass on: it is now the default (`NEXT_PUBLIC_LIQUID_GLASS=0` turns it off) and is mounted only after `load` + `requestIdleCallback`, with the CSS control shown until then, so the freeze no longer delays first paint (it still happens once, shortly after load, on a cold shader cache). No CSS effect is presented as the glass feature. |
| 4 — Quality and preview | Done locally; no preview deployment | Acceptance matrix below. Lab performance compared with main under identical, alternating conditions. No push, PR or Vercel preview (requires authorization). |
| 5 — Owner revision (14 Dec 2026) | Done locally | Owner asked for: the newer CV, glass on, a layout much closer to baichu.dev, and content that follows the CV. **CV:** `public/cv.pdf` is now the newer `CV - Ridho Muhammad Dafi (4).pdf` (moved over the old file). **Content (`portfolio-data.ts`) from the CV:** new Mustika Ratu AI Developer experience (Sep 2026 – Present); all experience bullets, the five CV skill groups, education 2022 – 2026, organisation bullets and the full patent title as written in the CV; Ratu AI added as the first project (CV project, public GitHub repo, case study at `/projects/ratu-ai`); bio no longer says "student". Abadi Jaya Film, Calmify and Kaki Lima case studies are kept although the CV does not list them as projects. Metadata URL is now the CV's `portfolioridho-sandy.vercel.app`; the placeholder OG image was removed. **Layout (Baichu-like, original motifs):** 1024 px ruled frame with rules that run the full viewport width, hatched bands between sections, centred section headings with counts, a construction-line banner with dial and `rd.` monogram (no third-party marks or calligraphy), profile with hatched name box, icon-tile info grid, WIB clock, monogram portrait with a turning dashed ring and a Resume pill, About as icon + dashed mono lines, Experience as a timeline with tech pills, Projects as blocks with the glass filter, Tech Stack as a logo grid (grey at rest; brand colour, tint and a name label on hover or keyboard focus; one tab stop with arrow keys), Education / Organization / Patents & Certification entries, Contact as link tiles. Case-study page restyled to match (numbered rows, bands, centred CTA). Logos: 27 Simple Icons paths (CC0) copied into `src/lib/tech-icons.ts`; see `src/lib/TECH-ICONS.md` (Git logo CC BY 3.0). Concepts without a logo (RAG, NLP, OCR, AI agents, PapaParse, REST API, component-driven UI, workflow automation) use neutral line icons and keep the CV wording. baichu.dev could not be rendered in automated Chromium (blank page), so the layout was derived from its HTML structure and the owner's screenshots. |
| 6 — More glass (14 Dec 2026) | Done locally | Owner approved two more surfaces. **Banner monogram:** `GlassCard` (clear, no frost, light tint, stronger bend) over the dial, rim on the dashed ring; static backdrop, so no `live`. **Resume button:** `GlassButton` (`asChild` on the real download link, `pull` off) over a new fine dot-grid panel (`.dots`) so the bend is visible. `glass-button.tsx` written verbatim from registry `r/button.json`; its shared files (`engine.ts`, `glass-layer.tsx`, `dom-snapshot.ts`) are byte-identical to the vendored copies. All glass surfaces use one shared WebGL2 context and mount after load + idle via `src/lib/use-after-load-idle.ts`; the flag is now `LIQUID_GLASS`. Navbar, tooltips and contact tiles stay solid (DESIGN §4). |
| 7 — Badge, search, grid, click bloom (14 Dec 2026) | Done locally | Read the official `docs/badge.md`, `docs/search.md`, `docs/layout.md` and `llms.txt`. **Badge:** upstream says GlassBadge is for one short word, *not* for several on one screen and *not* for status that must be read at a glance (the text moves). So the tech pills, the "Current" marker and the patent status stay plain text, and two badges are used, far apart: "Open" on the portrait (the availability sentence below says it in full) and "New" on Ratu AI. Monochrome, still under reduced motion, CSS marquee without WebGL. **Search:** GlassSearch strip under the banner over a fading square grid; four layers built from the CV data (Projects; Experience incl. organisation, education and patent; Tech Stack; Go to: sections, CV, email, LinkedIn, GitHub). Choosing a result opens the case study, scrolls to the section, downloads the CV or opens the profile in a new tab. Combobox/listbox from UI SDK Command; hidden without JS or with glass off. **Grid:** the same fading grid (`.grid-paper`) behind the project filter. **Click bloom:** a soft monochrome radial gradient spreads from the pointer on press (`ClickBloom` in the layout): a fixed pool of four spans animated with the Web Animations API (no DOM writes per click), `data-glass-skip` so glass snapshots ignore it, off under reduced motion. `glass-badge.tsx` and `glass-search.tsx` vendored verbatim (no network calls, eval or external URLs in either). |
| 8 — Owner banner art, colourful click bloom (14 Dec 2026) | Done locally | **Banner:** the owner's `public/banner light.png` / `banner dark.png` (2172×724, ~3 MB each) converted with sharp to WebP at 1086 and 2172 px (`public/banner/`, 42–183 KB) and used as a theme-specific CSS background (`.hero-art`, `image-set` 1x/2x, aspect 3:1), so only the active theme's image downloads (verified: one request per theme). The SVG construction banner and the glass monogram lens were removed (the artwork has its own "rd."), leaving five glass surfaces. The original PNGs are left untouched and uncommitted. **Click bloom:** at the owner's request now colourful, shapeless and faint: three blurred, irregular colour blots per press drift apart and fade (peak opacity 0.22–0.34; multiply blend on light, screen on dark). This overrides DESIGN.md's monochrome rule for this effect only. |
| 9 — CV update (22 Dec 2026) | Done, live | `public/cv.pdf` replaced with the owner's new CV. **New project** HIPMI Beyond the Court (`/projects/hipmi-beyond-the-court`, Web, third as on the CV) with its website and public repository; text only from the CV. **Freelance entry:** title, company and all six bullets as on the new CV. **SapaBidan demo** now links to its own video (`MUWwq-IfSbs`) instead of the DARSI Nurse one. Everything else on the CV is unchanged. |
| 10 — Project snapshots and repositories (22 Dec 2026) | Done locally | **Snapshots:** `snapshots` field in `portfolio-data.ts`; the first image is the row thumbnail, all appear on the case study (`public/projects/`, 14 WebP, about 700 KB, served through `next/image`). Sources: live sites (HIPMI, Abadi Jaya Film, Rent-A-Top); Ratu AI run locally from its public repository with a made-up session and no database; DARSI Nurse, SapaDARSI and SapaBidan from the owner's demo videos (dummy patient), cropped, no invented screens. Calmify and Kaki Lima keep their Figma embeds. **New project** Rent-A-Top (`/projects/rent-a-top`, text from the CV and the repository). **Repository links** added for Abadi Jaya Film, Rent-A-Top and DARSI Nurse (`darsi_nurse`, the owner's correction). The Abadi Jaya Film stack was corrected from its repository (React, Vite, Express.js, MySQL; it said Next.js and TypeScript). |

## Verification log

| Phase | Command | Result |
|---|---|---|
| 1 | `npm run typecheck` | Pass |
| 1 | `npm run lint` | Pass with 2 warnings (unused imports in carousel/timeline, replaced in Phase 2). One `no-unescaped-entities` error in the case-study page was fixed. |
| 1 | `NEXT_DIST_DIR=.next-verify npm run build` | Pass, 10 static pages |
| 1 | Screenshots of a project route (1440 light, 390 dark) | Header/theme render, 0 px overflow, no console errors |
| 2 | `npm run typecheck`, `npm run lint` | Pass, 0 problems |
| 2 | `NEXT_DIST_DIR=.next-verify npm run build` | Pass. `/` 939 B / 107 kB first load (main: 5.17 kB / 108 kB; snapshot: 17.6 kB / 127 kB) |
| 2 | `node tests/redesign-screens.cjs` | Home 0 px overflow at 320–1440 in both schemes, one h1; all five project routes 200 with one h1; no console errors |
| 2 | `node tests/redesign-acceptance.cjs` | 13/13 pass (filter, keyboard, theme persistence, CV 200 PDF, skip link, mobile menu Escape/focus, case studies, back navigation, no-JS, reduced motion, console) |
| 3 | `node tests/glass-check.cjs` | WebGL Chromium: 1 WebGL2 context, lens refracts labels mid-travel (`artifacts/redesign/glass/sheet.png`). `--disable-webgl --disable-webgl2`: 0 contexts, plain CSS pill, filter works identically. No errors in either, light and dark. |
| 3 | `node tests/contrast-check.cjs` | 14/14 ≥ 4.5:1 (lowest 6.62:1). Upstream's unselected tab colour was ~4.2:1 in light mode, so it is overridden in `globals.css` without editing the vendored file. |
| 3 | `node tests/redesign-acceptance.cjs` | 13/13. The keyboard test now asserts arrow keys, wrap and a single tab stop; UI SDK's segmented control does not implement Home/End (optional in the WAI-ARIA radio pattern). |
| 5 | `npx tsc --noEmit`, `npx eslint .` | Pass, 0 problems |
| 5 | `NEXT_DIST_DIR=.next-verify npm run build` | Pass (default build, glass on) |
| 5 | `node tests/redesign-acceptance.cjs` | 14/14 (6 projects, filter counts 6/3/1/2 with glass mounted, new Tech Stack keyboard/label check) |
| 5 | `node tests/redesign-screens.cjs` | Home 0 px overflow at 320–1440, light and dark, one h1; all six project routes 200, one h1; no console errors |
| 5 | `node tests/glass-check.cjs` (default build) | WebGL: 1 WebGL2 context; WebGL disabled: 0 contexts, CSS pill; filter works in both, light and dark, no errors |
| 5 | `node tests/contrast-check.cjs` | 14/14 ≥ 4.5:1 (lowest 6.62:1) |
| 6 | `tsc`, `eslint`, verify build, acceptance, screens, contrast | Pass (14/14 acceptance, 14/14 contrast, 0 px overflow, no console errors) |
| 6 | `node tests/glass-check.cjs` | WebGL: 1 WebGL2 context drawing 3 glass canvases; WebGL disabled: 0 contexts, CSS fallbacks (frosted pill/card), filter works; light and dark |
| 6 | Cold first visit, headed Chrome, fresh profile, real GPU (2 runs) | Long tasks on visit 1: 7.7 s + 0.9 s and 9.5 s + 1.2 s (filter only, earlier session: one 7.2–7.8 s task). Visits 2–3 and after a browser restart: none over 0.3 s. So the two new surfaces add roughly 1 s to the one-time freeze; noisy machine, compare with care. |
| 7 | `tsc`, `eslint`, verify build | Pass |
| 7 | `node tests/redesign-acceptance.cjs` | 15/15 (new: search finds Calmify and Enter opens its case study). The glass waits now target the filter's own host, since the "New" badge is also a glass host inside `#projects`. |
| 7 | `node tests/glass-check.cjs` | Pass (1 WebGL2 context, 6 glass canvases; WebGL off: 0 contexts, fallbacks work). One earlier run timed out waiting for the glass filter to mount; two reruns passed. |
| 7 | `node tests/contrast-check.cjs`, `node tests/redesign-screens.cjs` | 14/14; 0 px overflow, no console errors, all routes 200 |
| 7 | Cold first visit (3 runs, same method as phase 6) | Visit 1: 12.2 s, 7.4 + 1.3 s, 7.0 + 1.6 s of long tasks. Warm visits and after a restart: none over 0.3 s, **except one run where visit 3 also froze for 10.4 s**; not reproduced in two further runs and the cause is not identified (a shader variant compiled late, possibly by the search field, is a guess). |
| 8 | `tsc`, `eslint`, verify build, acceptance, screens, contrast | Pass (15/15, 0 px overflow, no console errors, 14/14) |
| 8 | `node tests/glass-check.cjs` | 3 of 4 runs passed; one run failed on a console-error assertion whose message was not captured, and was not reproduced in the next three runs |
| 9 | `tsc`, `eslint`, verify build, acceptance, screens, contrast, glass | Pass (15/15 with 7 projects and filter counts 7/3/2/2; 0 px overflow; 14/14; glass with and without WebGL). New website, repository and video links checked by hand: all public and correct. |
| 10 | `tsc`, `eslint`, verify build, acceptance, screens, contrast, glass | Pass (15/15 with 8 projects and filter counts 8/3/3/2; 0 px overflow; 14/14; glass with and without WebGL). All six thumbnails load on desktop and mobile. |

Known glass limitations: the focus ring on the tabs is upstream's blue `#3291FF` (vendored, not edited), not the neutral `--focus` token. Contrast is measured on the resting CSS pill; the lens over a label is transient, during the ~300 ms travel. Real mobile GPUs, Safari and Firefox were not tested.

Content changes, presentation only: nav label "Projects" → "Work", and "Home" removed from the nav (the monogram links home; `#home` still exists). Each project gained a `category` field matching REQUIREMENTS §3. No profile facts, dates, links or descriptions were edited.

Note: a `next dev` server was already running on this checkout (port 3000) and shares `.next`. Verification builds therefore use `NEXT_DIST_DIR=.next-verify` (git-ignored). Next rewrites `tsconfig.json`/`next-env.d.ts` for that folder, so those generated edits are reverted after each verify build.

## Acceptance matrix (REQUIREMENTS §8), final state

Default build (`NEXT_DIST_DIR=.next-verify npm run build`, served with `next start`); "glass" means the `NEXT_PUBLIC_LIQUID_GLASS=1` build.

| Test | Result |
|---|---|
| Install / build / typecheck | Pass: `npm install` (lockfile updated deliberately), build of 10 static pages, `tsc --noEmit` clean. Not re-run as `npm ci` from scratch on the final lockfile. |
| Lint | Pass, 0 problems (`eslint .`; vendored glass and Node test scripts ignored) |
| Home + each case study | Pass: home and all 8 case studies 200, one h1 each, breadcrumb back link, browser back works |
| CV + demo + socials | `/cv.pdf` 200 `application/pdf`. All `target=_blank` links have `rel=noopener`. External destinations (YouTube, Figma, LinkedIn, GitHub, abadijayafilm.com) were not fetched; hrefs are unchanged from main. |
| Category filter | Pass: counts 8/3/3/2, All restores, live region, keyboard (arrows, wrap and single tab stop tested; Home/End implemented in the CSS control but not covered by the test), no duplicate rows, all rows visible without JS |
| Theme | Pass: system → light → dark cycle, persists across reload, system clears storage; no hydration errors in console. The "unreadable flash" check is by inspection of the pre-paint script, not a measured frame capture. |
| Responsive | Pass: 0 px overflow at 320/375/390/768/1024/1440, light and dark |
| Glass enabled / disabled | Glass build: 1 real WebGL2 context and visible refraction (`artifacts/redesign/glass/sheet.png`); with WebGL disabled, 0 contexts and identical behaviour. Default build (since Phase 5): glass on, mounted after load + idle. Lighthouse was not re-run after Phase 5; expect TBT close to the session A glass row on a cold shader cache. |
| Reduced motion | Pass: filter works, no transforms (global reduced-motion rule) |
| Accessibility | Skip link first, landmarks, one h1, labelled radiogroup, menu Escape + focus return, `<details>` disclosures, 14/14 contrast ≥ 4.5:1 in both themes, Lighthouse a11y 100. No screen-reader (NVDA/VoiceOver) session was run. |
| Regression | All 5 original case studies (plus Ratu AI and HIPMI Beyond the Court), all main anchors (`#home #projects #about #experience #skills #contact`, plus `#education`), CV, demo/prototype links and the Figma embeds kept. New anchors: `#organization`, `#patent`, `#credentials`. |
| Git isolation | All work on `redesign/liquid-minimalism`, base `fea02a7`; `main` changed only by the owner-approved fast-forwards |

Screenshots (git-ignored): `artifacts/redesign/baseline/` (main) and `artifacts/redesign/after/` (default build), same script and viewports.

## Performance (lab, not field data)

Lighthouse 12, default mobile preset (simulated throttling), Chrome headless on the owner's Windows laptop (AMD Radeon). Production builds served locally; main from a separate worktree. Runs alternated main/redesign so load affects both. The machine was also running a `next dev` server, so absolute scores drifted between sessions (main scored 94, then 66–67, on the same build); compare rows within a session only.

| Session | Build | Perf (median) | TBT | LCP | FCP | CLS | Transfer |
|---|---|---|---|---|---|---|---|
| A (3 runs) | main | 94 | 0.25 s | 2.13 s | 1.03 s | 0 | 142 KiB |
| A (3 runs) | redesign with glass on | 44 | 10.1 s | 7.76 s | 1.39 s | 0.001 | — |
| B (5 runs) | main | 67 | 2.37 s | 2.59 s | 1.18 s | 0 | 142 KiB |
| B (5 runs) | redesign default | 71 | 1.46 s | 2.62 s | 1.42 s | 0 | 196 KiB |

- The ~250 ms later FCP and +54 KiB come mainly from Geist Sans + Mono (29 + 23 KiB woff2); main used system fonts.
- Glass cold start (headed Chrome, fresh profile, ANGLE D3D11, real GPU): one 7.2–7.8 s long task on the first visit, 0.3 s or nothing on later visits and after a browser restart (shader disk cache). The official docs page `liquidglass.onemorethink.dev/docs/tabs` reproduced it: 7.3 s cold, 0 s warm. Profiled to the lens's WebGL program setup in `glass-lens.tsx`.
- Main-thread long tasks, 4× CPU throttle: default redesign ~0.4 s total (main: ~0.3–0.4 s); glass build ~7.9–8.4 s.

## Open decisions for the owner

Resolved on 14 Dec 2026: CV file (newer CV published at `/cv.pdf`), Liquid Glass (on by default), SapaBidan demo link (own video since the 22 Dec 2026 CV), profile facts (taken from the CV), canonical URL (the CV's `portfolioridho-sandy.vercel.app`), Ratu AI publication (listed on the owner's CV, public repository).

1. **Phone number.** `showPublicPhone: true` publishes a personal number (it is also on the CV). Keep it public?
2. **Vercel.** Production deploys from `main` (confirmed 22 Dec 2026). Whether branch previews are enabled is not verified.
3. **OG image / sitemap / robots.** No OG image exists yet; a sitemap and robots file can be added now that the domain is known.
4. **`framer-motion`** is unused (kept to avoid unrequested manifest churn); it can be removed.
5. **Optional P1 items not built:** command palette (FR-09), `/projects` and `/about` pages, LLM Inference Gateway (not on the CV).
