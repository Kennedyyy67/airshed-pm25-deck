import type { ReactNode } from "react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { DrawPath, PopG, Reveal } from "../components/MotionPrimitives";

type VP = { on: boolean; isStatic: boolean };

const T = { fontFamily: "var(--font-body)" } as const;
const M = { fontFamily: "var(--font-mono)" } as const;

/** Grid A: the eight coverage levels, with Iloilo's real capture rates marked. */
function GridAVisual({ on, isStatic }: VP) {
  const levels = [5, 10, 18, 28, 40, 60, 80, 100];
  const x = (v: number) => 14 + v * 2.5;
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Eight reference coverage levels from 5 to 100 percent; 18 and 28 percent are the real Iloilo stations">
      <DrawPath d="M14,64 L264,64" show={on} isStatic={isStatic} stroke="var(--ink-secondary)" strokeWidth={1.4} delay={0.05} />
      {levels.map((v, i) => {
        const real = v === 18 || v === 28;
        return (
          <PopG key={v} show={on} isStatic={isStatic} delay={0.25 + i * 0.06}>
            <circle cx={x(v)} cy="64" r={real ? 8 : 5.5} fill={real ? "var(--accent)" : "var(--surface)"} stroke={real ? "var(--accent)" : "var(--ink-secondary)"} strokeWidth="1.8" />
            <text x={x(v)} y={i % 2 ? 42 : 94} textAnchor="middle" fontSize="12" fill={real ? "var(--accent-ink)" : "var(--ink-muted)"} style={M}>{v}%</text>
          </PopG>
        );
      })}
      <text x="14" y="140" fontSize="13" fill="var(--ink-muted)" style={T}>Filled: Iloilo’s real capture rates</text>
    </svg>
  );
}

/** Grid B: wind resolution x noise level. */
function GridBVisual({ on, isStatic }: VP) {
  const cols = ["8", "16", "32"], rows = ["Low", "Medium", "High"];
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Three wind-sector resolutions crossed with three noise levels">
      {cols.map((c, i) => <text key={c} x={140 + i * 50} y="16" textAnchor="middle" fontSize="13" fill="var(--ink-muted)" style={M}>{c}</text>)}
      {rows.map((r, j) => (
        <g key={r}>
          <text x="0" y={46 + j * 32} fontSize="13" fill="var(--ink-secondary)" style={T}>{r} noise</text>
          {cols.map((_, i) => <PopG key={i} show={on} isStatic={isStatic} delay={0.2 + (j * 3 + i) * 0.05}><rect x={120 + i * 50} y={28 + j * 32} width="40" height="24" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity="0.5" /></PopG>)}
        </g>
      ))}
      <text x="0" y="140" fontSize="13" fill="var(--ink-muted)" style={T}>Columns: wind sectors. 30 mixtures each.</text>
    </svg>
  );
}

/** Grid C: greedy against exact optimum across site-set sizes (empty until measured). */
function GridCVisual({ on, isStatic }: VP) {
  const sizes = [10, 20, 40, 80];
  return (
    <svg viewBox="0 0 280 150" width="100%" role="img" aria-label="Greedy placement compared with the exact optimum at four candidate set sizes; values filled after Grid C">
      <line x1="20" y1="30" x2="270" y2="30" stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="5 4" />
      <text x="270" y="22" textAnchor="end" fontSize="13" fill="var(--accent-2)" style={T}>exact optimum</text>
      {sizes.map((s, i) => {
        const bx = 40 + i * 60;
        return (
          <g key={s}>
            <rect x={bx} y="30" width="28" height="80" rx="4" fill="var(--surface)" stroke="var(--hairline)" strokeWidth="1.1" />
            {[50, 70, 90].map((ty) => (
              <line key={ty} x1={bx + 5} x2={bx + 23} y1={ty} y2={ty} stroke="var(--hairline-soft)" strokeWidth="1" />
            ))}
            <line x1={bx + 2} x2={bx + 26} y1="108" y2="108" stroke="var(--ink-muted)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x={bx + 14} y="128" textAnchor="middle" fontSize="13" fill="var(--ink-muted)" style={M}>{s}</text>
          </g>
        );
      })}
      <DrawPath d="M20,110 L270,110" show={on} isStatic={isStatic} stroke="var(--ink-secondary)" strokeWidth={1.2} delay={0.05} />
      <text x="20" y="148" fontSize="13" fill="var(--ink-muted)" style={T}>Candidate sites; filled after Grid C</text>
    </svg>
  );
}

const COLS: { k: string; q: string; d: ReactNode; v: (p: VP) => ReactNode }[] = [
  { k: "Grid A", q: "Is the verdict right?", d: "Subsample the real record at eight coverage levels, next to a synthetic reference whose true calibration is known. Score every verdict.", v: (p) => <GridAVisual {...p} /> },
  { k: "Grid B", q: "Is the attribution honest?", d: <>Inject known source mixtures into the real sensor series. Compare against plain non-negative least squares and the published framework<span className="cite">[13]</span>.</>, v: (p) => <GridBVisual {...p} /> },
  { k: "Grid C", q: "Is greedy placement good enough?", d: "Turn unanswerable questions into hitting-set instances. Compare greedy set cover with the exact optimum from branch-and-bound.", v: (p) => <GridCVisual {...p} /> },
];

const STATS = [
  { v: "1,600", l: "verdicts per calibration baseline" },
  { v: "270", l: "attribution fits per baseline" },
  { v: "1,000", l: "bootstrap resamples" },
  { v: "α = 0.05", l: "significance level" },
];

export default function Slide08Methodology({ step, isStatic }: SlideProps) {
  const meta = getMeta("08");
  return (
    <SlideFrame meta={meta} title="Three test grids where the right answer is known">
      <div style={{ position: "absolute", left: 0, top: 60, width: 1712, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 64 }}>
        {COLS.map((c, i) => (
          <Reveal key={c.k} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top">
              <span className="num">{c.k}</span>
              <h2 className="h3" style={{ marginTop: 8 }}>{c.q}</h2>
              <div style={{ margin: "22px 0 18px", maxWidth: 440 }}>{c.v({ on: isStatic || step >= i + 1, isStatic })}</div>
              <p className="p" style={{ fontSize: 18, margin: 0, maxWidth: 480 }}>{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 20, width: 1712, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", columnGap: 64 }}>
        {STATS.map((s) => (
          <div key={s.l} style={{ borderTop: "1.5px solid var(--hairline)", paddingTop: 14 }}>
            <div className="tabular" style={{ fontSize: 40, fontWeight: 500, letterSpacing: "-0.03em" }}>{s.v}</div>
            <div style={{ fontSize: 16, color: "var(--ink-muted)", marginTop: 4 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
