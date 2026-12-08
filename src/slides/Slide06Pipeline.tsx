import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import GeoBase from "../components/GeoBase";
import { DrawPath, GrowRect, PopG, Reveal } from "../components/MotionPrimitives";

type IP = { on: boolean; isStatic: boolean };

const T = { fontFamily: "var(--font-body)" } as const;
const M = { fontFamily: "var(--font-mono)" } as const;

/* ---------- 1. Coverage audit: station x month collocation heat strip (illustrative pattern) ---------- */
function CoverageInstrument({ on, isStatic }: IP) {
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const rows = [
    { n: "Leganes", v: [0.5, 0.4, 0.1, 0, 0.3, 0.6, 0.2, 0, 0.1, 0.5, 0.4, 0.2] },
    { n: "USA", v: [0.2, 0, 0, 0.3, 0.1, 0, 0.4, 0.2, 0, 0, 0.3, 0.1] },
    { n: "La Paz", v: null },
  ];
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Heat strip of collocated hours by station and month; La Paz has no PM2.5">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <defs>
        <pattern id="p6hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--hairline-soft)" /><rect width="2" height="6" fill="var(--hairline)" /></pattern>
      </defs>
      {rows.map((r, j) => (
        <g key={r.n}>
          <text x="12" y={62 + j * 46} fontSize="13.5" fill="var(--ink-secondary)" style={T}>{r.n}</text>
          {months.map((_, i) => (
            <PopG key={i} show={on} isStatic={isStatic} delay={0.1 + (j * 12 + i) * 0.018}>
              <rect x={78 + i * 22} y={44 + j * 46} width="19" height="26" rx="3"
                fill={r.v ? "var(--accent-2)" : "url(#p6hatch)"} fillOpacity={r.v ? 0.08 + r.v[i] * 1.3 : 1} />
            </PopG>
          ))}
        </g>
      ))}
      {months.map((m, i) => <text key={i} x={87.5 + i * 22} y="32" textAnchor="middle" fontSize="12" fill="var(--ink-muted)" style={M}>{m}</text>)}
      <text x="78" y="200" fontSize="12.5" fill="var(--ink-muted)" style={T}>Hatched: TSP only, no PM2.5</text>
      <text x="78" y="220" fontSize="12.5" fill="var(--ink-muted)" style={T}>Pattern illustrative</text>
    </svg>
  );
}

/* ---------- 2. Identifiability gate: narrow collocation range leaves slope unconstrained ---------- */
function GateInstrument({ on, isStatic }: IP) {
  const pts: [number, number][] = [[150, 128], [160, 118], [168, 132], [176, 121], [158, 140], [182, 126], [172, 112], [164, 124]];
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Collocated points in a narrow range: many calibration lines fit equally well, so the gate refuses">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <line x1="30" y1="196" x2="310" y2="196" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      <line x1="30" y1="24" x2="30" y2="196" stroke="var(--ink-secondary)" strokeWidth="1.2" />
      {[80, 140, 200, 260].map((tx) => (
        <line key={tx} x1={tx} x2={tx} y1="196" y2="201" stroke="var(--ink-muted)" strokeWidth="0.75" />
      ))}
      {[64, 108, 152].map((ty) => (
        <line key={ty} x1="25" x2="30" y1={ty} y2={ty} stroke="var(--ink-muted)" strokeWidth="0.75" />
      ))}
      {[[-0.3, 1], [0, 0.6], [0.4, 0.2]].map(([a, o], i) => {
        const y = (x: number) => 126 - (x - 166) * (a as number) * 1.6 + (o as number) * 0;
        return <DrawPath key={i} d={`M44,${y(44)} L294,${y(294)}`} show={on} isStatic={isStatic} stroke="var(--accent)" strokeWidth={1.8} opacity={0.45 + i * 0.15} delay={0.45 + i * 0.18} />;
      })}
      {pts.map(([x, y], i) => <PopG key={i} show={on} isStatic={isStatic} delay={0.1 + i * 0.04}><circle cx={x} cy={y} r="4.8" fill="var(--ink-secondary)" opacity="0.82" /></PopG>)}
      <text x="40" y="218" fontSize="12.5" fill="var(--ink-muted)" style={T}>Sensor reading</text>
      <text x="18" y="110" fontSize="12.5" fill="var(--ink-muted)" style={T} transform="rotate(-90 18 110)" textAnchor="middle">Reference</text>
      <rect x="192" y="12" width="152" height="48" rx="7" fill="var(--alert-soft)" stroke="var(--alert)" strokeOpacity="0.2" strokeWidth="1" />
      <text x="268" y="32" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--alert)" style={T}>Refuse, or name</text>
      <text x="268" y="50" textAnchor="middle" fontSize="12.5" fill="var(--alert)" style={T}>the data it needs</text>
    </svg>
  );
}

/* ---------- 3. Attribution: merged pair stays one bar ---------- */
function AttributionInstrument({ on, isStatic }: IP) {
  const rows = [{ n: "Coal + port, merged", v: 190, w: 54, merged: true }, { n: "Sugar belt", v: 150, w: 30, merged: false }];
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Attribution bars where an unresolvable pair is reported as one merged bar with an uncertainty whisker">
      <rect x="2" y="2" width="356" height="236" rx="10" fill="var(--canvas)" stroke="var(--hairline-soft)" strokeWidth="1" />
      <defs>
        <pattern id="p6merge" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--alert-soft)" /><rect width="3" height="7" fill="var(--alert)" fillOpacity="0.45" /></pattern>
      </defs>
      {rows.map((r, i) => (
        <g key={r.n}>
          <text x="22" y={50 + i * 78} fontSize="14.5" fontWeight="600" fill="var(--ink)" style={T}>{r.n}</text>
          <GrowRect show={on} isStatic={isStatic} delay={0.15 + i * 0.15} x={22} y={60 + i * 78} width={r.v} height={24} rx={3} fill={r.merged ? "url(#p6merge)" : "var(--accent)"} stroke={r.merged ? "var(--alert)" : "none"} />
          <line x1={22 + r.v - r.w} x2={22 + r.v + r.w} y1={72 + i * 78} y2={72 + i * 78} stroke="var(--ink-secondary)" strokeWidth="1.6" />
          <line x1={22 + r.v - r.w} x2={22 + r.v - r.w} y1={64 + i * 78} y2={80 + i * 78} stroke="var(--ink-secondary)" strokeWidth="1.6" />
          <line x1={22 + r.v + r.w} x2={22 + r.v + r.w} y1={64 + i * 78} y2={80 + i * 78} stroke="var(--ink-secondary)" strokeWidth="1.6" />
        </g>
      ))}
      <text x="22" y="220" fontSize="12.5" fill="var(--ink-muted)" style={T}>Never split a pair the data can’t separate</text>
    </svg>
  );
}

/* ---------- 4. Placement: candidate sites on real GeoBase silhouette ---------- */
function PlacementInstrument({ on, isStatic }: IP) {
  const sites = [{ x: 74, y: 74, c: 1 }, { x: 150, y: 152, c: 0 }, { x: 236, y: 94, c: 2 }, { x: 112, y: 186, c: 1 }];
  const px = (x: number) => (x + 6.5) * 26;
  const py = (y: number) => (10.5 - y) * 20;
  return (
    <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Candidate sites scored by how many open questions each answers; the best site is chosen">
      <defs>
        <clipPath id="p6geo"><rect x="2" y="2" width="356" height="236" rx="10" /></clipPath>
      </defs>
      <g clipPath="url(#p6geo)">
        <GeoBase px={px} py={py} width={360} height={240} borders={false} />
        <circle cx="232" cy="140" r="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.2" />
        <circle cx="228" cy="174" r="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.2" />
        {sites.map((s, i) => (
          <PopG key={i} show={on} isStatic={isStatic} delay={0.15 + i * 0.1}>
            {s.c === 2 && <circle cx={s.x} cy={s.y} r="42" fill="var(--accent-2)" fillOpacity="0.08" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 4" />}
            {s.c === 2 && on && !isStatic && <circle cx={s.x} cy={s.y} r="22" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" className="anim-range-a" />}
            <path d={`M${s.x},${s.y - 9} l9,9 l-9,9 l-9,-9 z`} fill={s.c === 2 ? "var(--accent-2)" : "var(--surface)"} stroke="var(--accent-2)" strokeWidth="1.8" strokeDasharray={s.c === 2 ? undefined : "3 2"} />
            <text x={s.x + 15} y={s.y + 5} fontSize="13.5" fill={s.c === 2 ? "var(--accent-2)" : "var(--ink-secondary)"} fontWeight={s.c === 2 ? 600 : 400} style={M}>+{s.c}</text>
          </PopG>
        ))}
        <text x="16" y="26" fontSize="12.5" fill="var(--ink-secondary)" style={{ ...T, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 3 }}>Open questions each site would answer</text>
      </g>
      <rect x="2" y="2" width="356" height="236" rx="10" fill="none" stroke="var(--hairline-soft)" strokeWidth="1" />
    </svg>
  );
}

const STAGES: { v: (p: IP) => JSX.Element; t: string }[] = [
  { v: (p) => <CoverageInstrument {...p} />, t: "Count the hours a sensor and a PM2.5 reference truly overlap." },
  { v: (p) => <GateInstrument {...p} />, t: "Decide if calibration is identifiable, or name the coverage it needs." },
  { v: (p) => <AttributionInstrument {...p} />, t: "Attribute by wind and lag; merge sources the geometry can’t split." },
  { v: (p) => <PlacementInstrument {...p} />, t: "Pick the site that answers the most open questions per station." },
];

const COL_W = 400;
const GAP = (1712 - 4 * COL_W) / 3;
const cx = (i: number) => COL_W / 2 + i * (COL_W + GAP);

export default function Slide06Pipeline({ step, isStatic }: SlideProps) {
  const meta = getMeta("06");
  return (
    <SlideFrame meta={meta} title="Each stage passes a verdict to the next">
      <div style={{ position: "absolute", left: 0, top: 120, width: 1712 }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${COL_W}px)`, columnGap: GAP }}>
          {STAGES.map((s, i) => {
            const active = isStatic || step === i + 1;
            const past = !isStatic && step > i + 1;
            return (
              <Reveal key={i} show={step >= i + 1} isStatic={isStatic}>
                <div
                  className={`instrument ${active ? "on" : ""}`}
                  style={{ height: 270, display: "flex", alignItems: "flex-end", opacity: past ? 0.48 : 1, transition: isStatic ? undefined : "opacity 0.4s ease, border-color 0.45s, box-shadow 0.45s" }}
                >
                  {s.v({ on: isStatic || step >= i + 1, isStatic })}
                </div>
              </Reveal>
            );
          })}
        </div>

        <svg width="1712" height="64" style={{ display: "block", marginTop: 18 }}>
          {[0, 1, 2].map((i) => (
            <line key={i} x1={cx(i) + 22} y1="32" x2={cx(i + 1) - 22} y2="32" stroke="var(--accent)" strokeWidth="2" strokeDasharray="8 6"
              className={isStatic ? undefined : "bus-flow"} opacity={isStatic || step >= i + 2 ? 1 : 0.22} style={{ transition: "opacity 0.5s" }} />
          ))}
          {/* refusal branch off stage 2 */}
          <g opacity={isStatic || step >= 2 ? 1 : 0} style={{ transition: "opacity 0.5s" }}>
            <path d={`M${cx(1)},51 L${cx(1)},62`} stroke="var(--alert)" strokeWidth="2" strokeDasharray="3 3" />
          </g>
          {STAGES.map((_, i) => (
            <g key={i} opacity={isStatic || step >= i + 1 ? 1 : 0.18} style={{ transition: "opacity 0.5s" }}>
              <circle cx={cx(i)} cy="32" r="19" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
              <text x={cx(i)} y="38" textAnchor="middle" fontSize="16" fontWeight="500" fill="var(--accent-ink)" fontFamily="var(--font-mono)">{i + 1}</text>
            </g>
          ))}
        </svg>

        <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${COL_W}px)`, columnGap: GAP, marginTop: 8 }}>
          {STAGES.map((s, i) => (
            <Reveal key={i} show={step >= i + 1} isStatic={isStatic} delay={0.08}>
              <p style={{ fontSize: 20, lineHeight: 1.45, color: "var(--ink)", margin: 0, maxWidth: 340 }}>{s.t}</p>
              {i === 1 && <p style={{ fontSize: 16, lineHeight: 1.45, color: "var(--alert)", margin: "10px 0 0", maxWidth: 340 }}>If it refuses, attribution does not run on that branch.</p>}
            </Reveal>
          ))}
        </div>
        <Reveal show={step >= 4} isStatic={isStatic} delay={0.2} style={{ marginTop: 40 }}>
          <div style={{ fontSize: 15, color: "var(--ink-muted)" }}>Diagrams are schematic. The inverse follows receptor-model practice<span className="cite">[12]</span> and identifiability-aware apportionment<span className="cite">[13]</span>.</div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
