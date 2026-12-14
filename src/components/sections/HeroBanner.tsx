/**
 * Banner artwork supplied by the owner (public/banner/*.webp, converted from `banner light.png`
 * and `banner dark.png`). It is a CSS background, so only the image for the active theme is
 * downloaded; see `.hero-art` in globals.css. Decorative, hidden from assistive technology.
 */
export function HeroBanner() {
  return <div aria-hidden="true" className="hero-art aspect-[3/1] min-h-36 w-full select-none" />;
}
