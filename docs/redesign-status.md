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
| 1 — Foundation | Not started | |
| 2 — Content-first redesign | Not started | |
| 3 — Liquid Glass integration | Not started | |
| 4 — Quality and preview | Not started | |

## Open decisions for the owner

1. **CV file.** Production serves `/cv.pdf`. The local worktree deleted it and added `CV - Ridho Muhammad Dafi (4).pdf`. Which CV should be published at `/cv.pdf`?
2. **Phone number.** `showPublicPhone: true` publishes a personal number. Keep it public?
3. **SapaBidan demo link** is identical to the DARSI Nurse demo link. Is that correct?
4. **Profile facts.** Student status, "2022 – Present" and availability text are kept as is until confirmed.
5. **Vercel.** Confirm that the production branch is `main` and whether branch previews are enabled.
