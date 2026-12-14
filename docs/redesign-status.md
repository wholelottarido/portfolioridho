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
| 2 — Content-first redesign | Not started | |
| 3 — Liquid Glass integration | Not started | |
| 4 — Quality and preview | Not started | |

## Verification log

| Phase | Command | Result |
|---|---|---|
| 1 | `npm run typecheck` | Pass |
| 1 | `npm run lint` | Pass with 2 warnings (unused imports in carousel/timeline, replaced in Phase 2). One `no-unescaped-entities` error in the case-study page was fixed. |
| 1 | `NEXT_DIST_DIR=.next-verify npm run build` | Pass, 10 static pages |
| 1 | Screenshots of a project route (1440 light, 390 dark) | Header/theme render, 0 px overflow, no console errors |

Note: a `next dev` server was already running on this checkout (port 3000) and shares `.next`. Verification builds therefore use `NEXT_DIST_DIR=.next-verify` (git-ignored). Next rewrites `tsconfig.json`/`next-env.d.ts` for that folder, so those generated edits are reverted after each verify build.

## Open decisions for the owner

1. **CV file.** Production serves `/cv.pdf`. The local worktree deleted it and added `CV - Ridho Muhammad Dafi (4).pdf`. Which CV should be published at `/cv.pdf`?
2. **Phone number.** `showPublicPhone: true` publishes a personal number. Keep it public?
3. **SapaBidan demo link** is identical to the DARSI Nurse demo link. Is that correct?
4. **Profile facts.** Student status, "2022 – Present" and availability text are kept as is until confirmed.
5. **Vercel.** Confirm that the production branch is `main` and whether branch previews are enabled.
