import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

const STREAMS = [
  { f: "Low-cost PM2.5, hourly", d: "11 AirGradient monitors", from: <>OpenAQ archive<span className="cite">[9][47]</span></> },
  { f: "Reference station tables", d: "La Paz, Leganes, USA, 2016 to 2025", from: <>EMB Region VI<span className="cite">[2][39]</span></> },
  { f: "Active fires, sugar belt", d: "375 m fire detections", from: <>FIRMS VIIRS<span className="cite">[42]</span></> },
  { f: "Wind speed and direction", d: "Hourly reanalysis", from: <>ERA5<span className="cite">[43]</span></> },
];

const TIERS = [
  { n: "01", t: "Harmonize and audit coverage", d: "Five schemas joined into one table, provenance on every field. Count collocated hours per site and month." },
  { n: "02", t: "Calibration identifiability gate", d: "Returns a coverage requirement, or reports the refusal. A refusal is a designed outcome, not a failure." },
  { n: "03", t: "Attribution and separability", d: "A wind-conditioned, lagged, non-negative inverse. Source pairs the geometry can’t split are merged." },
  { n: "04", t: "Station placement", d: "A hitting set over the unanswerable questions: the site that answers the most per station added." },
];

export default function Slide05Architecture({ step, isStatic }: SlideProps) {
  const meta = getMeta("05");
  return (
    <SlideFrame meta={meta} title="Four public data streams feed one gated pipeline">
      <div className="hero" style={{ position: "absolute", left: 0, top: 60, width: 880, padding: "30px 36px 30px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid var(--hairline-soft)", paddingBottom: 16 }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 25, fontWeight: 600, letterSpacing: "-0.02em" }}>Input streams</span>
          <span className="chip soft">All public, no field work</span>
        </div>
        {STREAMS.map((r, i) => (
          <Reveal key={r.f} show isStatic={isStatic} delay={0.25 + i * 0.07} y={8}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 20, alignItems: "center", padding: "18px 0", borderBottom: "1px solid var(--hairline-soft)" }}>
            <div>
              <div style={{ fontSize: 20, color: "var(--ink)", fontWeight: 600 }}>{r.f}</div>
              <div style={{ fontSize: 16, color: "var(--ink-secondary)", marginTop: 3 }}>{r.d}</div>
            </div>
            <span className="chip">{r.from}</span>
          </div>
          </Reveal>
        ))}
        <div style={{ marginTop: 26 }}>
          <div style={{ fontSize: 15, color: "var(--ink-muted)", marginBottom: 10 }}>Outputs</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px", fontSize: 17, color: "var(--ink)" }}>
            <span>Source-resolved PM2.5 with uncertainty</span>
            <span>Placement recommendation</span>
            <span>Ten-year record re-graded under WHO 2021</span>
            <span>Coverage requirement for procurement</span>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 960, top: 70, width: 752, display: "flex", flexDirection: "column", gap: 34 }}>
        {TIERS.map((t, i) => (
          <Reveal key={t.n} show={step >= i + 1} isStatic={isStatic}>
            <div className="rule-top" style={{ display: "grid", gridTemplateColumns: "56px 1fr", columnGap: 10, borderColor: i === 1 ? "var(--accent)" : undefined }}>
              <span className="num" style={{ paddingTop: 6 }}>{t.n}</span>
              <div>
                <h2 className="h3">{t.t}</h2>
                <p className="p" style={{ fontSize: 18 }}>{t.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
