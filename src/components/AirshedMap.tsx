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
  view?: { x0: number; x1: number; y0: number; y1: number };
  width?: number;
  height?: number;
  plumes?: boolean;
  candidate?: Pt | null;
  labels?: boolean;
  minimalLabels?: boolean;
}

export default function AirshedMap({
  isStatic,
  view = { x0: -7.2, x1: 10.6, y0: -3.2, y1: 13.0 },
  width = 860,
  height = 640,
  plumes = true,
  candidate = null,
  labels = true,
  minimalLabels = false,
}: Props) {
  const k = Math.min(width / (view.x1 - view.x0), height / (view.y1 - view.y0));
  const px = (x: number) => (x - view.x0) * k;
  const py = (y: number) => (view.y1 - y) * k;
  const P = (p: Pt) => `${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`;
  const plume = (s: Pt) => {
    const u = { x: -Math.SQRT1_2, y: -Math.SQRT1_2 }, n = { x: -u.y, y: u.x };
    const side = (g: number) => Array.from({ length: 7 }, (_, a) => {
      const w = (a ? 0.45 + 0.3 * a : 0.2) * g;
      return { x: s.x + u.x * a * 0.9 + n.x * w, y: s.y + u.y * a * 0.9 + n.y * w };
    });
    return [...side(1), ...side(-1).reverse()].map(P).join(" ");
  };
  const t = { fontFamily: "var(--font-body)" } as const;
  const sources = [
    { p: COAL, n: "Coal plant", d: "317.4 MW CFB", dx: 24, dy: -6 },
    { p: PORT, n: "Bulk port (approx.)", d: "Lapuz waterfront", dx: 24, dy: 10 },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" role="img" aria-label="Map of the Metro Iloilo airshed on real municipal boundaries: coal plant, bulk port, reference stations and one candidate station">
      <defs>
        <linearGradient id="am-inflow" x1="1" x2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <clipPath id="am-clip"><rect width={width} height={height} rx="14" /></clipPath>
      </defs>
      <g clipPath="url(#am-clip)">
        <GeoBase px={px} py={py} width={width} height={height} />
        <rect x={width - 150} y="0" width="150" height={height} fill="url(#am-inflow)" />

        {labels && !minimalLabels && PLACES.map((p) => (
          <text key={p.n} x={px(p.x)} y={py(p.y)} fontSize="14" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-display)" }}>{p.n}</text>
        ))}

        {plumes && (
          <FadeG show isStatic={isStatic} delay={0.5}>
            {[COAL, PORT].map((s, i) => <polygon key={i} points={plume(s)} fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeOpacity="0.34" strokeWidth="1" strokeDasharray="4 4" className={isStatic ? undefined : "anim-flow-slow"} />)}
          </FadeG>
        )}

        {/* Reference stations: double-ring crosshair survey reticles + leader elbows */}
        {REFS.map((r) => {
          const rx = px(r.p.x), ry = py(r.p.y);
          const ex = rx - 20, ey = ry + r.dy;
          return (
            <g key={r.n}>
              <circle cx={rx} cy={ry} r="10" fill="var(--surface)" fillOpacity="0.85" stroke={r.pm ? "var(--accent-2)" : "var(--ink-muted)"} strokeWidth="1.2" strokeDasharray={r.pm ? undefined : "3 2"} />
              <line x1={rx - 14} x2={rx + 14} y1={ry} y2={ry} stroke={r.pm ? "var(--accent-2)" : "var(--ink-muted)"} strokeWidth="0.75" />
              <line x1={rx} x2={rx} y1={ry - 14} y2={ry + 14} stroke={r.pm ? "var(--accent-2)" : "var(--ink-muted)"} strokeWidth="0.75" />
              <rect x={rx - 4} y={ry - 4} width="8" height="8" rx="1.2" fill={r.pm ? "var(--accent-2)" : "var(--surface)"} stroke={r.pm ? "var(--surface)" : "var(--ink-muted)"} strokeWidth="1.2" />
              {labels && (
                <>
                  <polyline points={`${rx - 10},${ry} ${ex + 6},${ey} ${ex},${ey}`} fill="none" stroke="var(--ink-muted)" strokeWidth="0.9" />
                  <circle cx={ex} cy={ey} r="2" fill="var(--ink)" />
                  <text x={ex - 6} y={ey + 4} textAnchor="end" fontSize="14.5" fontWeight="600" fill="var(--ink)" style={t}>{minimalLabels ? r.n.replace(" (approx.)", "") : r.n}</text>
                  {!minimalLabels && <text x={ex - 6} y={ey + 20} textAnchor="end" fontSize="12.5" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>{r.pm ? `PM2.5, ${r.cap}` : "TSP only"}</text>}
                </>
              )}
            </g>
          );
        })}

        {/* Sources: geometric triangle aperture reticles + leader elbows */}
        {sources.map((s) => {
          const sx = px(s.p.x), sy = py(s.p.y);
          const ex = sx + s.dx, ey = sy + s.dy;
          return (
            <g key={s.n}>
              <circle cx={sx} cy={sy} r="13" fill="none" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1" />
              <polygon points={`${sx},${sy - 8} ${sx + 7.5},${sy + 5.5} ${sx - 7.5},${sy + 5.5}`} fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.8" strokeLinejoin="round" />
              <circle cx={sx} cy={sy + 1} r="2.2" fill="var(--accent)" />
              {labels && (
                <>
                  <polyline points={`${sx + 9},${sy} ${ex - 6},${ey} ${ex},${ey}`} fill="none" stroke="var(--accent-ink)" strokeOpacity="0.6" strokeWidth="0.9" />
                  <circle cx={ex} cy={ey} r="2" fill="var(--accent-ink)" />
                  <text x={ex + 6} y={ey + 4} fontSize="15.5" fontWeight="600" fill="var(--accent-ink)" style={{ fontFamily: "var(--font-display)" }}>{minimalLabels ? s.n.replace(" (approx.)", "") : s.n}</text>
                  {!minimalLabels && <text x={ex + 6} y={ey + 20} fontSize="12.5" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>{s.d}</text>}
                </>
              )}
            </g>
          );
        })}

        {labels && (
          <>
            <text x={width - 18} y="34" textAnchor="end" fontSize="15.5" fontWeight="600" fill="var(--accent-ink)" style={{ fontFamily: "var(--font-display)" }}>Negros sugar belt</text>
            {!minimalLabels && <text x={width - 18} y="52" textAnchor="end" fontSize="12.5" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>40–90 km E →</text>}
          </>
        )}

        {candidate && (
          <FadeG show isStatic={isStatic} delay={0.7}>
            {!isStatic && [0, 1].map((r) => (
              <circle key={r} cx={px(candidate.x)} cy={py(candidate.y)} r="24" fill="none" stroke="var(--accent-2)" strokeWidth="1.6" className={r ? "anim-range-b" : "anim-range-a"} />
            ))}
            <path d={`M${px(candidate.x)},${py(candidate.y) - 10} l10,10 l-10,10 l-10,-10 z`} fill="var(--accent-2)" stroke="var(--surface)" strokeWidth="1.8" />
            {labels && <text x={px(candidate.x) - 14} y={py(candidate.y) + 22} textAnchor="end" fontSize="13.5" fontWeight="600" fill="var(--accent-2)" style={{ fontFamily: "var(--font-mono)" }}>+1 station?</text>}
          </FadeG>
        )}

        {labels && !minimalLabels && (
          <g>
            <line x1="18" x2={18 + 5 * k} y1={height - 22} y2={height - 22} stroke="var(--ink-muted)" strokeWidth="1.5" />
            <text x="18" y={height - 30} fontSize="11.5" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>5 km</text>
          </g>
        )}
      </g>
    </svg>
  );
}
