/**
 * Liquid Glass surfaces (WebGL): the project filter, the banner monogram and the Resume button. On by default, at the owner's request
 * (14 Dec 2026), with the trade-off below accepted.
 *
 * Measured on 14 Dec 2026 (AMD Radeon, Chrome via ANGLE/D3D11): the lens compiles its
 * shader synchronously, which blocks the main thread for ~7.3–7.8 s on a visitor's first
 * load (cold GPU shader cache). The official docs site shows the same freeze, so this is
 * upstream behaviour. Warm loads are fast. See docs/redesign-status.md.
 *
 * To soften it, each surface mounts only after the page has loaded and the browser is idle
 * (`useAfterLoadIdle`); its plain CSS version is shown until then.
 *
 * Build with NEXT_PUBLIC_LIQUID_GLASS=0 to turn it off; the glass code is then not loaded at all.
 */
export const LIQUID_GLASS = process.env.NEXT_PUBLIC_LIQUID_GLASS !== "0";
