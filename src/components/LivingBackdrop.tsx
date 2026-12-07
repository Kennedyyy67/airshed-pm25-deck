import type { SlideTheme } from "../tokens";

/** Soft studio spotlight + ultra-subtle 64px drafting grid (0.028 opacity). */
export default function LivingBackdrop({ theme }: { theme: SlideTheme }) {
  const dark = theme === "dark";
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute", inset: 0,
          background: dark
            ? "radial-gradient(1100px 700px at 62% 38%, oklch(0.24 0.03 250 / 0.9), transparent 70%)"
            : "radial-gradient(1200px 760px at 58% 34%, oklch(1 0 0 / 0.95), transparent 70%)",
        }}
      />
      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, opacity: dark ? 0.06 : 0.028 }}>
        <defs>
          <pattern id={`grid-${theme}`} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke={dark ? "#fff" : "#0f172a"} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill={`url(#grid-${theme})`} />
      </svg>
      {/* drafting corner marks */}
      {[[48, 48, 1, 1], [1872, 48, -1, 1], [48, 1032, 1, -1], [1872, 1032, -1, -1]].map(([x, y, sx, sy], i) => (
        <svg key={i} width="20" height="20" style={{ position: "absolute", left: (x as number) - (sx === 1 ? 0 : 20), top: (y as number) - (sy === 1 ? 0 : 20), opacity: dark ? 0.35 : 0.3 }}>
          <path d={`M ${sx === 1 ? 0 : 20} ${sy === 1 ? 20 : 0} L ${sx === 1 ? 0 : 20} ${sy === 1 ? 0 : 20} L ${sx === 1 ? 20 : 0} ${sy === 1 ? 0 : 20}`} fill="none" stroke={dark ? "#fff" : "#0f172a"} strokeWidth="1.2" />
        </svg>
      ))}
    </div>
  );
}
