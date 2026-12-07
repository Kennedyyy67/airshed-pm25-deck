import { FadeG } from "./MotionPrimitives";
import GeoBase from "./GeoBase";
import { SITES } from "../geo/iloiloGeo";

/**
 * Metro Iloilo airshed on real PSGC boundaries (km, x = east, y = north, origin Plaza Libertad).
 * Plant, university and Leganes positions are from OpenStreetMap; the port and La Paz station are approximate.
 */
type Pt = { x: number; y: number };
export const COAL: Pt = SITES.coal;
export const PORT: Pt = SITES.port;
export const NEW_SITE: Pt = SITES.new;
const REFS = [
  { n: "Leganes", p: SITES.leganes, pm: true, cap: "28%", dy: 0 },
  { n: "Univ. of San Agustin", p: SITES.usa, pm: true, cap: "18%", dy: 0 },
  { n: "La Paz (approx.)", p: SITES.lapaz, pm: false, cap: "", dy: -22 },
];
const PLACES = [
  { n: "Iloilo City", x: -4.6, y: -0.9 },
  { n: "Leganes", x: -1.4, y: 12.2 },
  { n: "Pavia", x: -4.6, y: 7.2 },
  { n: "Guimaras", x: 7.2, y: -1.2 },
];

interface Props {
  isStatic: boolean;
  /** viewport in km */
  view?: { x0: number; x1: number; y0: number; y1: number };
  width?: number;
  height?: number;
  plumes?: boolean;
  candidate?: Pt | null;
  labels?: boolean;
}

export default function AirshedMap({ isStatic, view = { x0: -7.2, x1: 10.6, y0: -3.2, y1: 13.0 }, width = 860, height = 640, plumes = true, candidate = null, labels = true }: Props) {
  const k = Math.min(width / (view.x1 - view.x0), height / (view.y1 - view.y0));
  const px = (x: number) => (x - view.x0) * k;
  const py = (y: number) => (view.y1 - y) * k;
  const P = (p: Pt) => `${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`;
  // Amihan (from NE): plume envelopes heading SW, widening downwind
  const plume = (s: Pt) => {
    const u = { x: -Math.SQRT1_2, y: -Math.SQRT1_2 }, n = { x: -u.y, y: u.x };
    const side = (g: number) => Array.from({ length: 7 }, (_, a) => {
      const w = (a ? 0.45 + 0.3 * a : 0.2) * g;
      return { x: s.x + u.x * a * 0.9 + n.x * w, y: s.y + u.y * a * 0.9 + n.y * w };
    });
    return [...side(1), ...side(-1).reverse()].map(P).join(" ");
  };
  const t = { fontFamily: "var(--font-body)", paintOrder: "stroke", stroke: "var(--land)", strokeWidth: 4, strokeLinejoin: "round" } as const;
  const sources = [
    { p: COAL, n: "Coal plant", d: "317.4 MW CFB", dx: 22, dy: -6 },
    { p: PORT, n: "Bulk port (approx.)", d: "Lapuz waterfront", dx: 22, dy: 10 },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" role="img" aria-label="Map of the Metro Iloilo airshed on real municipal boundaries: coal plant, bulk port, reference stations and one candidate station">
      <defs>
        <linearGradient id="am-inflow" x1="1" x2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.3" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <clipPath id="am-clip"><rect width={width} height={height} rx="14" /></clipPath>
      </defs>
      <g clipPath="url(#am-clip)">
        <GeoBase px={px} py={py} width={width} height={height} />
        <rect x={width - 150} y="0" width="150" height={height} fill="url(#am-inflow)" />

        {labels && PLACES.map((p) => (
          <text key={p.n} x={px(p.x)} y={py(p.y)} fontSize="15" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-display)" }}>{p.n}</text>
        ))}

        {plumes && (
          <FadeG show isStatic={isStatic} delay={0.5}>
            {[COAL, PORT].map((s, i) => <polygon key={i} points={plume(s)} fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeOpacity="0.5" strokeDasharray="4 4" className={isStatic ? undefined : "anim-flow-slow"} />)}
          </FadeG>
        )}

        {REFS.map((r) => (
          <g key={r.n}>
            <rect x={px(r.p.x) - 8} y={py(r.p.y) - 8} width="16" height="16" rx="2" fill={r.pm ? "var(--accent-2)" : "var(--surface)"} stroke={r.pm ? "var(--surface)" : "var(--ink-muted)"} strokeWidth="2" strokeDasharray={r.pm ? undefined : "3 2"} />
            {labels && (
              <>
                <text x={px(r.p.x) - 14} y={py(r.p.y) + 5 + r.dy} textAnchor="end" fontSize="15" fontWeight="600" fill="var(--ink)" style={t}>{r.n}</text>
                <text x={px(r.p.x) - 14} y={py(r.p.y) + 23 + r.dy} textAnchor="end" fontSize="13" fill="var(--ink-muted)" style={t}>{r.pm ? `PM2.5, ${r.cap} of hours` : "TSP only, no PM2.5"}</text>
              </>
            )}
          </g>
        ))}

        {sources.map((s) => (
          <g key={s.n}>
            <circle cx={px(s.p.x)} cy={py(s.p.y)} r="12" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx={px(s.p.x)} cy={py(s.p.y)} r="4.5" fill="var(--accent)" />
            {labels && (
              <>
                <text x={px(s.p.x) + s.dx} y={py(s.p.y) + s.dy} fontSize="16" fontWeight="600" fill="var(--accent-ink)" style={{ ...t, fontFamily: "var(--font-display)" }}>{s.n}</text>
                <text x={px(s.p.x) + s.dx} y={py(s.p.y) + s.dy + 18} fontSize="13" fill="var(--ink-muted)" style={t}>{s.d}</text>
              </>
            )}
          </g>
        ))}

        {labels && (
          <>
            <text x={width - 18} y="34" textAnchor="end" fontSize="16" fontWeight="600" fill="var(--accent-ink)" style={{ fontFamily: "var(--font-display)" }}>Negros sugar belt</text>
            <text x={width - 18} y="54" textAnchor="end" fontSize="13" fill="var(--ink-muted)" style={t}>40 to 90 km east →</text>
          </>
        )}

        {candidate && (
          <FadeG show isStatic={isStatic} delay={0.7}>
            {!isStatic && [0, 1].map((r) => (
              <circle key={r} cx={px(candidate.x)} cy={py(candidate.y)} r="26" fill="none" stroke="var(--accent-2)" strokeWidth="2" className={r ? "anim-range-b" : "anim-range-a"} />
            ))}
            <path d={`M${px(candidate.x)},${py(candidate.y) - 12} l12,12 l-12,12 l-12,-12 z`} fill="var(--accent-2)" stroke="var(--surface)" strokeWidth="2" />
            {labels && <text x={px(candidate.x) - 18} y={py(candidate.y) + 26} textAnchor="end" fontSize="14" fontWeight="600" fill="var(--accent-2)" style={t}>+1 station?</text>}
          </FadeG>
        )}

        {labels && (
          <g>
            <line x1="18" x2={18 + 5 * k} y1={height - 22} y2={height - 22} stroke="var(--ink-muted)" strokeWidth="2" />
            <text x="18" y={height - 32} fontSize="12" fill="var(--ink-muted)" style={t}>5 km</text>
          </g>
        )}
      </g>
    </svg>
  );
}
