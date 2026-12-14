# Vendored: Liquid Glass UI

- Source: https://liquidglass.onemorethink.dev (shadcn registry) / https://github.com/bilalgursen/liquid-glass
- Upstream `main` at vendoring time: `ce60ac1563d41a28db965233eeb793e6608b7774` (2026-12-12), site version "v3.4 Beta"
- Registry items: `r/tabs.json`, `r/card.json`, `r/button.json`, `r/badge.json`, `r/search.json` (fetched 2026-12-14; their shared files are identical to the ones from tabs/card). Files are written verbatim from the registry JSON; do not edit them. Customize only through props and class names, as upstream asks.
- Peer packages pinned by the registry: `@ui-sdk/core@0.1.0-beta.13`, `@ui-sdk/react@0.1.0-beta.13`
- License: MIT, see `LICENSE` in this folder. The source files keep their upstream attribution comments (Glisse, Glass HQ liquid-glass, Liquid Glass Studio, all MIT).

| File | sha256 (first 12) |
|---|---|
| dom-snapshot.ts | b3a0eadfa044 |
| engine.ts | 597409226025 |
| glass-badge.tsx | 6ddc49e9e538 |
| glass-button.tsx | 0d54e0b64d15 |
| glass-card.tsx | 83cd1eb12d5e |
| glass-counter.tsx | 949b4bf5ef50 |
| glass-layer.tsx | 700aff9aeb16 |
| glass-lens.tsx | 3eea7db919cb |
| glass-search.tsx | e430146734e6 |
| glass-tabs.tsx | 0f891be29507 |

The earlier full-bundle copy (38 files, identical code but with header comments stripped) is preserved in commit `7539e7f`.

To update: fetch the registry JSON again, review the diff, then rewrite these files verbatim (for example with `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json`, after reviewing what it writes).
