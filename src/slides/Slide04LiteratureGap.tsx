import { Check, X } from "lucide-react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { Reveal } from "../components/MotionPrimitives";

type Row = { work: string; ref: string; marks: [boolean, boolean, boolean, boolean]; limit: string };

const PRIOR: Row[] = [
  { work: "deSouza et al., network calibration", ref: "[14]", marks: [false, false, false, false], limit: "Assumes plenty of collocation with a reference" },
  { work: "Balzano and Nowak, blind calibration", ref: "[16]", marks: [true, false, false, false], limit: "No reference needed, but gain only up to a scalar and offset is lost" },
  { work: "Bhardwaj and Subramanian, identifiability-aware apportionment", ref: "[13]", marks: [false, false, true, false], limit: "Assumes calibrated sensors; does not place stations" },
  { work: "Thompson and Pisso, network design", ref: "[21]", marks: [false, false, false, false], limit: "Places stations for estimation precision, not a named source pair" },
];

const HEAD = ["Works with a thin reference", "Says when calibration is impossible", "Merges what it can’t separate", "Places a station to split a source pair"];

function Mark({ ok }: { ok: boolean }) {
  return ok
    ? <Check size={22} strokeWidth={2.4} color="var(--accent-ink)" />
    : <X size={20} strokeWidth={2} color="var(--ink-muted)" style={{ opacity: 0.55 }} />;
}

export default function Slide04LiteratureGap({ step, isStatic }: SlideProps) {
  const meta = getMeta("04");
  const on = isStatic || step >= 1;
  return (
    <SlideFrame meta={meta} title="No study asks if a sparse network can be calibrated at all">
      <div className="hero" style={{ position: "absolute", left: 0, top: 64, width: 1712, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 460 }}>Prior work</th>
              {HEAD.map((h) => <th key={h} style={{ textAlign: "center", width: 170 }}>{h}</th>)}
              <th>What it leaves open</th>
            </tr>
          </thead>
          <tbody>
            {PRIOR.map((r) => (
              <tr key={r.work}>
                <td className="strong">{r.work}<span className="cite">{r.ref}</span></td>
                {r.marks.map((m, i) => <td key={i} style={{ textAlign: "center" }}><span style={{ display: "inline-flex" }}><Mark ok={m} /></span></td>)}
                <td style={{ fontSize: 18 }}>{r.limit}</td>
              </tr>
            ))}
            <tr className={step >= 1 || isStatic ? "hl" : ""} style={{ transition: "background 0.4s" }}>
              <td className="strong" style={{ opacity: on ? 1 : 0, transition: "opacity 0.45s" }}>This study</td>
              {[0, 1, 2, 3].map((i) => (
                <td key={i} style={{ textAlign: "center", opacity: on ? 1 : 0, transition: "opacity 0.45s" }}>
                  <span style={{ display: "inline-flex" }}><Check size={24} strokeWidth={2.6} color="var(--accent-ink)" /></span>
                </td>
              ))}
              <td className="accent" style={{ fontSize: 18, opacity: on ? 1 : 0, transition: "opacity 0.45s" }}>Proposed method; the verdict may be a refusal</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Reveal show={step >= 2} isStatic={isStatic} style={{ position: "absolute", left: 0, top: 600, width: 1500 }}>
        <div className="rule-left rule-accent">
          <p style={{ fontSize: 23, lineHeight: 1.5, margin: 0, color: "var(--ink)" }}>
            We contribute two methods with stated baselines, a calibration-identifiability criterion and a pair-resolving placement, then apply them to produce the first source-resolved PM2.5 attribution for a Philippine city.
          </p>
        </div>
      </Reveal>
    </SlideFrame>
  );
}
