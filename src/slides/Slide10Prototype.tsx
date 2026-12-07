import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { HeroIn, Reveal } from "../components/MotionPrimitives";

const media = (f: string) => `./media/${f}`; // relative: works with base "./" and file:// PDF export

export default function Slide10Prototype({ step, isStatic }: SlideProps) {
  const meta = getMeta("10");
  return (
    <SlideFrame meta={meta} title="A sandbox where panelists place the next station">
      <HeroIn isStatic={isStatic} delay={0.12} style={{ position: "absolute", left: 0, top: 44, width: 1080 }}><div className="hero" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 24px", borderBottom: "1px solid var(--hairline-soft)" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 19 }}>Placement sandbox, two stations placed</span>
          <span style={{ display: "flex", gap: 8 }}><span className="chip teal">Identifiable</span><span className="chip">3 of 3 pairs separable</span></span>
        </div>
        <img src={media("demo-identifiable.png")} alt="Sandbox screenshot: Metro Iloilo map with two new stations, calibration identifiable, all three source pairs separable" style={{ display: "block", width: "100%" }} />
      </div></HeroIn>

      <div style={{ position: "absolute", left: 1150, top: 44, width: 562 }}>
        <Reveal show={step >= 1} isStatic={isStatic}>
          <div className="rule-top">
            <div className="num">Before any station: the gate refuses</div>
            <img src={media("crop-refuse.png")} alt="Stage 1 panel showing REFUSE, unidentifiable calibration, with the coverage requirement" style={{ width: "100%", marginTop: 12, borderRadius: 10, border: "1px solid var(--hairline-soft)" }} />
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.1} style={{ marginTop: 24 }}>
          <div className="rule-top">
            <div className="num">One station: plant and port stay merged</div>
            <img src={media("crop-merged.png")} alt="Attribution panel with coal plant and bulk port reported as one combined bar" style={{ width: "100%", marginTop: 12, borderRadius: 10, border: "1px solid var(--hairline-soft)" }} />
          </div>
        </Reveal>
        <Reveal show={step >= 1} isStatic={isStatic} delay={0.2} style={{ marginTop: 22 }}>
          <div className="rule-left rule-accent" style={{ fontSize: 17, lineHeight: 1.5, color: "var(--ink)" }}>
            Synthetic scenario with illustrative values, not results. Live demo on localhost:5177. For deeper questions, press G for the backup slides.
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
