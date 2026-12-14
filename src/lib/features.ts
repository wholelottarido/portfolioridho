/**
 * Liquid Glass filter (WebGL lens on the project filter). Off by default.
 *
 * Measured on 14 Dec 2026 (AMD Radeon, Chrome via ANGLE/D3D11): the lens compiles its
 * shader synchronously, which blocks the main thread for ~7.3–7.8 s on a visitor's first
 * load (cold GPU shader cache). The official docs site shows the same freeze, so this is
 * upstream behaviour. Warm loads are fast. See docs/redesign-status.md.
 *
 * Enable for evaluation with NEXT_PUBLIC_LIQUID_GLASS=1 at build time (for example in a
 * Vercel preview). When off, the glass code is not loaded at all.
 */
export const LIQUID_GLASS_FILTER = process.env.NEXT_PUBLIC_LIQUID_GLASS === "1";
