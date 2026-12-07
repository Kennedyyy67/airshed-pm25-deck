import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

const SO = [
  { n: "SO 01", t: "Audit the reference record", d: "Collocation hours, site spread, seasons and capture rate per station. Measure how far Iloilo falls below what calibration needs.", o: "Objective 1" },
  { n: "SO 02", t: "Decide if calibration is possible", d: "A criterion that returns a coverage requirement or a refusal, tested against blind, collocated and assume-it-works baselines.", o: "Objectives 2 and 3" },
  { n: "SO 03", t: "Attribute, and merge what can’t be split", d: "A wind-conditioned inverse with uncertainty. A separability map of which source pairs the network cannot resolve.", o: "Objectives 4 and 5" },
  { n: "SO 04", t: "Place the next station", d: "A hitting set over the unanswerable questions, solved greedily and checked against the exact optimum. Then the full operating envelope.", o: "Objectives 6 and 7" },
];

export default function Slide03Objectives({ step, isStatic }: SlideProps) {
  const meta = getMeta("03");
  return (
    <SlideFrame meta={meta} title="Find out what the network can answer, then fix it">
      <div className="hero" style={{ position: "absolute", left: 0, top: 70, width: 1500, padding: "30px 40px 32px 44px", borderLeft: "5px solid var(--accent)" }}>
        <div className="num">General objective</div>
        <p style={{ fontFamily: "var(--font-display)", fontSize: 29, lineHeight: 1.36, letterSpacing: "-0.015em", margin: "12px 0 0", fontWeight: 500 }}>
          Design and evaluate a calibration-identifiability criterion and a station-placement method for low-cost sensor networks, and use them to produce Metro Iloilo’s source-resolved PM2.5 attribution.
        </p>
      </div>
      <div style={{ position: "absolute", left: 0, top: 360, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "52px 72px" }}>
        {SO.map((s, i) => (
          <Reveal key={s.n} show={step >= (i < 2 ? 1 : 2)} isStatic={isStatic} delay={i % 2 ? 0.1 : 0}>
            <div className="rule-top">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="num">{s.n}</span>
                <span style={{ fontSize: 15, color: "var(--ink-muted)" }}>{s.o}</span>
              </div>
              <h2 className="h3" style={{ marginTop: 8 }}>{s.t}</h2>
              <p className="p">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
