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
| 3 — Liquid Glass integration | Done (filter); nav intentionally solid | Read the official installation page and llms.txt (v3.4 Beta; React 19, Tailwind v4, `@/` alias; peers `@ui-sdk/core`/`@ui-sdk/react`; shadcn `@4.24.1`; MIT). The pre-existing 38-file copy was diffed against the live registry: code identical, but upstream header comments (including MIT attributions) had been stripped. Replaced with the verbatim `r/tabs.json` + `r/card.json` files (7), upstream LICENSE and `VENDOR.md` (commit, hashes, update procedure); 31 unused files removed. `@ui-sdk/*` pinned to the exact registry version; unused `@base-ui/react` and `class-variance-authority` removed. **Surface 1, the project filter:** `GlassTabs` (radiogroup, one tab stop, arrow keys); lens travel and refraction verified in WebGL Chromium. **Surface 2, the nav capsule: not glassed.** A sticky header is always on screen, so `GlassCard` would need `live` (a per-frame DOM repaint for the whole visit), or would show a stale backdrop. That fails the DESIGN §4 performance/readability gate. The header is solid, with no CSS blur imitating glass. |
| 4 — Quality and preview | Not started | |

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

## Open decisions for the owner

1. **CV file.** Production serves `/cv.pdf`. The local worktree deleted it and added `CV - Ridho Muhammad Dafi (4).pdf`. Which CV should be published at `/cv.pdf`?
2. **Phone number.** `showPublicPhone: true` publishes a personal number. Keep it public?
3. **SapaBidan demo link** is identical to the DARSI Nurse demo link. Is that correct?
4. **Profile facts.** Student status, "2022 – Present" and availability text are kept as is until confirmed.
5. **Vercel.** Confirm that the production branch is `main` and whether branch previews are enabled.
