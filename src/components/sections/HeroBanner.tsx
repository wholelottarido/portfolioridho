/**
 * Decorative banner: construction lines, a dial and the "rd." monogram.
 * Original geometry (no third-party marks); hidden from assistive technology.
 */
const CX = 512;
const CY = 120;

function ticks(count: number, inner: number, outer: number, major: number, majorOuter: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const r2 = i % major === 0 ? majorOuter : outer;
    const round = (n: number) => Math.round(n * 100) / 100;
    return {
      x1: round(CX + Math.cos(a) * inner),
      y1: round(CY + Math.sin(a) * inner),
      x2: round(CX + Math.cos(a) * r2),
      y2: round(CY + Math.sin(a) * r2)
    };
  });
}

const dial = ticks(72, 100, 106, 6, 112);
const ruler = Array.from({ length: 65 }, (_, i) => ({ x: i * 16, h: i % 4 === 0 ? 10 : 5 }));

export function HeroBanner() {
  return (
    <div aria-hidden="true" className="relative h-44 select-none overflow-hidden sm:h-60">
      <svg
        viewBox="0 0 1024 240"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-border"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {/* Construction lines */}
        <line x1="0" y1={CY} x2="1024" y2={CY} strokeDasharray="4 6" />
        <line x1={CX} y1="0" x2={CX} y2="240" strokeDasharray="4 6" />
        <line x1={CX - 240} y1="0" x2={CX + 240} y2="240" strokeOpacity="0.6" />
        <line x1={CX + 240} y1="0" x2={CX - 240} y2="240" strokeOpacity="0.6" />
        <line x1={CX - 300} y1="0" x2={CX - 300} y2="240" strokeOpacity="0.6" />
        <line x1={CX + 300} y1="0" x2={CX + 300} y2="240" strokeOpacity="0.6" />
        <rect x={CX - 180} y="24" width="360" height="192" strokeOpacity="0.6" />

        {/* Dial */}
        <circle cx={CX} cy={CY} r="100" />
        <circle cx={CX} cy={CY} r="72" strokeDasharray="3 5" />
        <circle cx={CX} cy={CY} r="44" />
        {dial.map((t, i) => (
          <line key={i} {...t} />
        ))}
        {[0, 90, 180, 270].map((deg) => {
          const a = (deg * Math.PI) / 180;
          return (
            <rect
              key={deg}
              x={CX + Math.round(Math.cos(a) * 100) - 3}
              y={CY + Math.round(Math.sin(a) * 100) - 3}
              width="6"
              height="6"
              className="fill-background"
            />
          );
        })}

        {/* Ruler along the bottom edge */}
        {ruler.map((t) => (
          <line key={t.x} x1={t.x} y1={240} x2={t.x} y2={240 - t.h} />
        ))}
      </svg>

      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
        rd<span className="text-muted-foreground">.</span>
      </span>
      <span className="meta absolute left-4 top-3 sm:left-6">rd. / portfolio</span>
      <span className="meta absolute bottom-4 right-4 sm:right-6">JKT · UTC+7</span>
    </div>
  );
}
