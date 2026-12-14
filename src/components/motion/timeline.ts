export const motionConfig = {
  heroScreens: 4, workScreens: 12, toolkitScreens: 7,
  smoothingMs: 160, stagger: 0.5, dropDuration: 0.46,
  dropHeight: 7, tilt: 0.18, rotation: 70 * Math.PI / 180, pixelRatio: 1.5
};
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
// One pinned viewport for the complete laptop → Selected Works journey.
export const heroDistance = motionConfig.heroScreens - 1;
export const workDistance = motionConfig.workScreens - 1;
export const journeyDistance = heroDistance + workDistance;
export function journeyPose(progress: number) {
  const distance = clamp(progress) * journeyDistance;
  return {
    hero: clamp(distance / heroDistance),
    works: clamp((distance - heroDistance) / workDistance),
    inWorks: distance >= heroDistance
  };
}
export function chapterAt(progress: number, count: number) {
  const scaled = clamp(progress) * count;
  return { index: Math.min(count - 1, Math.floor(scaled)), local: scaled >= count ? 1 : scaled % 1 };
}
export function workPose(progress: number) {
  const { index, local } = chapterAt(progress, 3);
  // 55% action; remaining 45% splits 48/52 between dismantle and assembly.
  const split = .55 + .45 * .48;
  if (index === 0 && local < .12) return { index, assembly: local / .12, action: 0 };
  if (local < .55 || index === 2) return { index, assembly: 1, action: clamp(local / .55) };
  if (local < split) return { index, assembly: 1 - (local - .55) / (.45 * .48), action: 1 };
  return { index: index + 1, assembly: (local - split) / (.45 * .52), action: 0 };
}

