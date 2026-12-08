import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { DrawPath, FadeG, Reveal } from "../components/MotionPrimitives";
import GeoBase from "../components/GeoBase";
import { SITES } from "../geo/iloiloGeo";

/* Real geometry (km about Plaza Libertad): PSGC boundaries, OSM sites; port approximate. */
type Pt = { x: number; y: number };
const COAL: Pt = SITES.coal;
const PORT: Pt = SITES.port;
const LEG: Pt = SITES.leganes;
const NEW: Pt = SITES.new;

const W = 1060, H = 690, X0 = -6.4, Y1 = 11.2, K = 60;
const px = (x: number) => (x - X0) * K;
const py = (y: number) => (Y1 - y) * K;
const deg = (a: Pt, b: Pt) => (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI; // math angle, east = 0

/** The 45-degree wind sector (8-sector rose) that contains a bearing, as an SVG wedge. */
function sectorPath(c: Pt, bearing: number, r: number) {
  const k = Math.round(bearing / 45), a0 = (k * 45 - 22.5) * Math.PI / 180, a1 = (k * 45 + 22.5) * Math.PI / 180;
  const p = (a: number) => `${(px(c.x) + r * Math.cos(a)).toFixed(1)},${(py(c.y) - r * Math.sin(a)).toFixed(1)}`;
  return `M${px(c.x)},${py(c.y)} L${p(a0)} A${r},${r} 0 0 0 ${p(a1)} Z`;
}
function rose(c: Pt, r: number) {
  return Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    return <line key={i} x1={px(c.x)} y1={py(c.y)} x2={px(c.x) + r * Math.cos(a)} y2={py(c.y) - r * Math.sin(a)} stroke="var(--ink-muted)" strokeOpacity="0.45" strokeWidth="1" />;
  });
}
const ray = (a: Pt, b: Pt) => `M${px(a.x)},${py(a.y)} L${px(b.x)},${py(b.y)}`;

const STEPS = [
  { n: "1", t: "A station tells sources apart by wind direction.", d: "PM2.5 rises when the wind blows from a source. That direction is the source’s fingerprint at that station." },
  { n: "2", t: "From Leganes, plant and port share one sector.", d: "Both lie almost due south, 2° apart, so both fingerprints look identical. The pair is unresolvable: we merge it, never split it." },
  { n: "3", t: "One station in San Isidro, La Paz splits them.", d: "From there the plant lies east and the port southeast: two sectors, two fingerprints. Placement searches for exactly this kind of site." },
];

export default function Slide07SeparabilityProof({ step, isStatic }: SlideProps) {
  const meta = getMeta("07");
  const s1 = isStatic || step >= 1, s2 = isStatic || step >= 2, s3 = isStatic || step >= 3;
  const T = { fontFamily: "var(--font-body)", paintOrder: "stroke", stroke: "var(--canvas)", strokeWidth: 5, strokeLinejoin: "round" } as const;
  const legSector = deg(LEG, COAL);
  return (
    <SlideFrame meta={meta} title="Why one well-placed station splits two sources">
      <div className="hero" style={{ position: "absolute", left: 0, top: 44, width: 1100, padding: "20px 20px 14px" }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Wind-sector geometry: from Leganes the coal plant and port fall in one sector; from a new station east of the plant they fall in two">
          <GeoBase px={px} py={py} width={W} height={H} barangays />

          {/* Step 2: Leganes rose and the shared sector (dims when Step 3 focuses on San Isidro) */}
          <g style={{ opacity: s3 ? (isStatic ? 0.25 : 0.22) : 1, transition: isStatic ? undefined : "opacity 0.45s ease" }}>
            <FadeG show={s2} isStatic={isStatic}>
              {rose(LEG, 330)}
              <path d={sectorPath(LEG, legSector, 560)} fill="var(--alert)" fillOpacity="0.16" stroke="var(--alert)" strokeOpacity="0.6" />
              <text x={px(LEG.x) + 70} y={py(LEG.y) + 150} fontSize="17" fill="var(--alert)" fontWeight="600" style={T}>one sector:</text>
              <text x={px(LEG.x) + 70} y={py(LEG.y) + 172} fontSize="17" fill="var(--alert)" fontWeight="600" style={T}>merged</text>
            </FadeG>

            {/* Step 1: rays from Leganes */}
            <DrawPath d={ray(LEG, COAL)} show={s1} isStatic={isStatic} stroke="var(--accent)" strokeWidth={2.4} />
            <DrawPath d={ray(LEG, PORT)} show={s1} isStatic={isStatic} stroke="var(--accent)" strokeWidth={2.4} dash="7 6" delay={0.15} />
          </g>

          {/* Step 3: new station, two sectors */}
          <FadeG show={s3} isStatic={isStatic}>
            {rose(NEW, 140)}
            <path d={sectorPath(NEW, deg(NEW, COAL), 128)} fill="var(--accent-2)" fillOpacity="0.22" stroke="var(--accent-2)" />
            <path d={sectorPath(NEW, deg(NEW, PORT), 168)} fill="var(--accent-2)" fillOpacity="0.22" stroke="var(--accent-2)" />
          </FadeG>
          <DrawPath d={ray(NEW, COAL)} show={s3} isStatic={isStatic} stroke="var(--accent-2)" strokeWidth={2.4} delay={0.2} />
          <DrawPath d={ray(NEW, PORT)} show={s3} isStatic={isStatic} stroke="var(--accent-2)" strokeWidth={2.4} dash="7 6" delay={0.3} />

          {/* sources */}
          {[{ p: COAL, n: "Coal plant", dx: 24, a: "start" as const }, { p: PORT, n: "Bulk port (approx.)", dx: 24, a: "start" as const }].map((s) => (
            <g key={s.n}>
              <circle cx={px(s.p.x)} cy={py(s.p.y)} r="14" fill="var(--canvas)" stroke="var(--accent)" strokeWidth="2.6" />
              <circle cx={px(s.p.x)} cy={py(s.p.y)} r="5.5" fill="var(--accent)" />
              <text x={px(s.p.x) + s.dx} y={py(s.p.y) + 6} textAnchor={s.a} fontSize="19" fontWeight="600" fill="var(--accent)" style={{ ...T, fontFamily: "var(--font-display)" }}>{s.n}</text>
            </g>
          ))}
          {/* stations */}
          <rect x={px(LEG.x) - 10} y={py(LEG.y) - 10} width="20" height="20" rx="3" fill="var(--accent-2)" stroke="var(--canvas)" strokeWidth="2" />
          <text x={px(LEG.x) - 20} y={py(LEG.y) + 6} textAnchor="end" fontSize="19" fontWeight="600" fill="var(--ink)" style={T}>Leganes station</text>
          <FadeG show={s3} isStatic={isStatic}>
            {!isStatic && [0, 1].map((r) => (
              <circle key={r} cx={px(NEW.x)} cy={py(NEW.y)} r="30" fill="none" stroke="var(--accent-2)" strokeWidth="2" className={r ? "anim-range-b" : "anim-range-a"} />
            ))}
            <path d={`M${px(NEW.x)},${py(NEW.y) - 15} l15,15 l-15,15 l-15,-15 z`} fill="var(--accent-2)" stroke="var(--canvas)" strokeWidth="2" />
            <text x={px(NEW.x) - 24} y={py(NEW.y) - 4} textAnchor="end" fontSize="19" fontWeight="600" fill="var(--accent-2)" style={T}>+1 station, San Isidro</text>
            <text x={px(NEW.x) - 24} y={py(NEW.y) + 19} textAnchor="end" fontSize="17" fill="var(--accent-2)" style={T}>two sectors: separable</text>
          </FadeG>
          <text x="18" y={H - 16} fontSize="14" fill="var(--ink-muted)" style={T}>Boundaries: NAMRIA and PSA via OCHA COD-AB (CC BY-IGO). 8-sector wind rose. Port position approximate.</text>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 1170, top: 60, width: 542, display: "flex", flexDirection: "column", gap: 40 }}>
        {STEPS.map((s, i) => (
          <Reveal key={s.n} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top" style={{ borderColor: step >= i + 1 || isStatic ? "var(--accent)" : "var(--hairline)" }}>
              <span className="num">Step {s.n}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{s.t}</h2>
              <p className="p" style={{ fontSize: 19 }}>{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
