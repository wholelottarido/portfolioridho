# Redesign status

| Item | Value |
|---|---|
| Working branch | `redesign/liquid-minimalism` (local only, not pushed) |
| Base | `main` @ `fea02a728573d34102c65457dcc034c0c82fadbc` |
| Production branch | `main` (remote default; Vercel production branch not verifiable from repo) |
| Push / PR / preview | None. Requires owner authorization. |

## Phases

| Phase | Status | Notes |
|---|---|---|
| 0 — Inspect, branch, baseline | Done | See `docs/redesign-audit.md`. Pre-existing local work preserved in commit `7539e7f`. |
| 1 — Foundation | Done | Tailwind 3.4.19 → 4.3.5 (`@tailwindcss/postcss`, CSS-first `@theme`, `tailwind.config.ts` and autoprefixer removed). Semantic tokens per DESIGN.md §2, class-based dark variant. Geist Sans/Mono via `next/font`. Light/dark/system theme with pre-paint script (no new dependency). Sticky header (monogram, Work/About/Experience/Skills/Contact/Resume, active section, accessible mobile menu with Escape + focus return), ruled footer. ESLint 9 + `eslint-config-next` flat config; `npm run lint` now runs `eslint .` (the vendored glass copy and Node test scripts are ignored). Added `npm run typecheck`. Removed unused `tw-animate-css` and `shadcn` runtime deps; removed the cursor syntax trail (DESIGN §5). |
| 2 — Content-first redesign | Done | Home is one ruled single-column frame: signature band, profile (`#home`, only h1, Resume download, GitHub/LinkedIn/Contact), Selected work as a vertical list with an All / AI & Automation / Web / Design filter (radio group, arrow keys, live count, rows stay server-rendered and visible without JS), About, Experience (dates, role, company, highlights in `<details>`), Technical expertise (source groups, no scores), Education / Leadership / Patent (status shown as text), Contact (email, phone + WhatsApp still gated by `showPublicPhone`, profiles, CV). Case-study template rewritten as an article: breadcrumb, h1 (missing on main), role/stack/links, all source sections, numbered architecture flow, features, evaluation, Figma embed, related work, CTA; per-project `<title>`/description. Carousel, 3D scroll stage, letter-wave headings and old card/badge UI removed (recoverable from `fea02a7`/`7539e7f`); `three`, `@types/three`, `cn` uninstalled; `src/lib/utils.ts` restored to main's version. Scene-specific snapshot tests replaced by `tests/redesign-acceptance.cjs`. `/cv.pdf` restored from main. |
| 3 — Liquid Glass integration | **FR-07 incomplete: integrated and verified, off by default** | Read the official installation page and llms.txt (v3.4 Beta; React 19, Tailwind v4, `@/` alias; peers `@ui-sdk/core`/`@ui-sdk/react`; shadcn `@4.24.1`; MIT). The pre-existing 38-file copy was diffed against the live registry: code identical, but upstream header comments (including MIT attributions) had been stripped. Replaced with the verbatim `r/tabs.json` + `r/card.json` files (7), upstream LICENSE and `VENDOR.md` (commit, hashes, update procedure); 31 unused files removed. `@ui-sdk/*` pinned to the exact registry version; unused `@base-ui/react` and `class-variance-authority` removed. **Surface 1, the project filter:** `GlassTabs` (radiogroup, one tab stop, arrow keys); lens travel and refraction verified in WebGL Chromium. **Surface 2, the nav capsule: not glassed.** A sticky header is always on screen, so `GlassCard` would need `live` (a per-frame DOM repaint for the whole visit), or would show a stale backdrop. That fails the DESIGN §4 performance/readability gate. The header is solid, with no CSS blur imitating glass. **Blocker found in Phase 4:** GlassTabs compiles its lens shader synchronously; on a cold GPU shader cache this blocks the main thread for 7.3–7.8 s (see Performance). The default build therefore ships the CSS filter, and the glass control is opt-in via `NEXT_PUBLIC_LIQUID_GLASS=1` (`src/lib/features.ts`), lazy-loaded with the CSS control as fallback. No CSS effect is presented as the glass feature. |
| 4 — Quality and preview | Done locally; no preview deployment | Acceptance matrix below. Lab performance compared with main under identical, alternating conditions. No push, PR or Vercel preview (requires authorization). |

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

Known glass limitations: the focus ring on the tabs is upstream's blue `#3291FF` (vendored, not edited), not the neutral `--focus` token. Contrast is measured on the resting CSS pill; the lens over a label is transient, during the ~300 ms travel. Real mobile GPUs, Safari and Firefox were not tested.

Content changes, presentation only: nav label "Projects" → "Work", and "Home" removed from the nav (the monogram links home; `#home` still exists). Each project gained a `category` field matching REQUIREMENTS §3. No profile facts, dates, links or descriptions were edited.

Note: a `next dev` server was already running on this checkout (port 3000) and shares `.next`. Verification builds therefore use `NEXT_DIST_DIR=.next-verify` (git-ignored). Next rewrites `tsconfig.json`/`next-env.d.ts` for that folder, so those generated edits are reverted after each verify build.

## Acceptance matrix (REQUIREMENTS §8), final state

Default build (`NEXT_DIST_DIR=.next-verify npm run build`, served with `next start`); "glass" means the `NEXT_PUBLIC_LIQUID_GLASS=1` build.

| Test | Result |
|---|---|
| Install / build / typecheck | Pass: `npm install` (lockfile updated deliberately), build of 10 static pages, `tsc --noEmit` clean. Not re-run as `npm ci` from scratch on the final lockfile. |
| Lint | Pass, 0 problems (`eslint .`; vendored glass and Node test scripts ignored) |
| Home + each case study | Pass: all 5 routes 200, one h1 each, breadcrumb back link, browser back works |
| CV + demo + socials | `/cv.pdf` 200 `application/pdf`. All `target=_blank` links have `rel=noopener`. External destinations (YouTube, Figma, LinkedIn, GitHub, abadijayafilm.com) were not fetched; hrefs are unchanged from main. |
| Category filter | Pass: counts 5/2/1/2, All restores, live region, keyboard (arrows, wrap and single tab stop tested; Home/End implemented in the CSS control but not covered by the test), no duplicate rows, all rows visible without JS |
| Theme | Pass: system → light → dark cycle, persists across reload, system clears storage; no hydration errors in console. The "unreadable flash" check is by inspection of the pre-paint script, not a measured frame capture. |
| Responsive | Pass: 0 px overflow at 320/375/390/768/1024/1440, light and dark |
| Glass enabled / disabled | Glass build: 1 real WebGL2 context and visible refraction (`artifacts/redesign/glass/sheet.png`); with WebGL disabled, 0 contexts and identical behaviour. Default build: no WebGL. |
| Reduced motion | Pass: filter works, no transforms (global reduced-motion rule) |
| Accessibility | Skip link first, landmarks, one h1, labelled radiogroup, menu Escape + focus return, `<details>` disclosures, 14/14 contrast ≥ 4.5:1 in both themes, Lighthouse a11y 100. No screen-reader (NVDA/VoiceOver) session was run. |
| Regression | All 5 case studies, all main anchors (`#home #projects #about #experience #skills #contact`, plus `#education`), CV, demo/prototype links and the Figma embeds kept. New anchors: `#organization`, `#patent`, `#credentials`. |
| Git isolation | Branch `redesign/liquid-minimalism`, base `fea02a7`; `main` untouched (still `fea02a7`), nothing pushed |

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

1. **CV file.** Production serves `/cv.pdf`. The local worktree deleted it and added `CV - Ridho Muhammad Dafi (4).pdf`. Which CV should be published at `/cv.pdf`?
2. **Phone number.** `showPublicPhone: true` publishes a personal number. Keep it public?
3. **SapaBidan demo link** is identical to the DARSI Nurse demo link. Is that correct?
4. **Profile facts.** Student status, "2022 – Present" and availability text are kept as is until confirmed.
5. **Vercel.** Confirm that the production branch is `main` and whether branch previews are enabled.
6. **Liquid Glass.** Keep the glass filter off (recommended until upstream compiles shaders asynchronously or reduces the cold-start cost), or enable it with `NEXT_PUBLIC_LIQUID_GLASS=1` and accept a multi-second freeze on first visits on some GPUs. It could also be reported upstream with the measurements above.
7. **Canonical domain / OG image.** `openGraph.url` and the image are still the `https://example.com` placeholders from main. A canonical URL, sitemap and robots need the confirmed domain (currently `portfolioridho-sandy.vercel.app`?).
8. **`framer-motion`** is now unused (kept to avoid unrequested manifest churn); it can be removed.
9. **Optional P1 items not built:** command palette (FR-09), `/projects` and `/about` pages, new candidate projects (Ratu AI, Novara, LLM Inference Gateway) pending facts and publication clearance.
