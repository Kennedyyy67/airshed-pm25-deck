import { getMeta, type SlideProps } from "../tokens";
import { HeroIn, MaskLine, Reveal } from "../components/MotionPrimitives";
import SdgBadges from "../components/SdgBadges";
import AirshedMap, { NEW_SITE } from "../components/AirshedMap";

const MEMBERS = ["Ryuske Sendo R. Fabros", "Earl Shanlie D. Nengasca", "John Mark S. Panganiban", "Michael John D. Ramos", "Nathan Jez E. Sarrosa"];

export default function Slide01Cover({ isStatic }: SlideProps) {
  getMeta("01");
  return (
    <div className="slide-pad" style={{ flexDirection: "row", gap: 64, alignItems: "center" }}>
      <div style={{ flex: "0 0 820px" }}>
        <div className="eyebrow" style={{ marginBottom: 28 }}><span className="dash" />Concept proposal defense, CC 208</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 56, lineHeight: 1.05, letterSpacing: "-0.028em", margin: 0 }}>
          <MaskLine isStatic={isStatic}>Calibration Identifiability</MaskLine>
          <MaskLine isStatic={isStatic} delay={0.07}>and Source-Separability–Driven</MaskLine>
          <MaskLine isStatic={isStatic} delay={0.14}>Sensor Placement</MaskLine>
        </h1>
        <Reveal show isStatic={isStatic} delay={0.3}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1.3, letterSpacing: "-0.015em", color: "var(--ink-secondary)", margin: "20px 0 0", fontWeight: 500 }}>
            for PM2.5 Attribution in Metro Iloilo
          </p>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.42}>
          <p style={{ fontSize: 23, lineHeight: 1.5, color: "var(--ink-secondary)", margin: "34px 0 0", maxWidth: 720 }}>
            We test whether Iloilo’s air sensors can be calibrated at all, then name the one new station that makes an unanswerable source question answerable.
          </p>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.48}>
          <div style={{ marginTop: 36 }}>
            <SdgBadges goals={[11, 3, 13]} />
          </div>
        </Reveal>
        <Reveal show isStatic={isStatic} delay={0.54}>
          <div className="rule-top" style={{ marginTop: 28, width: 640 }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: "var(--ink)" }}>BSCS 3B, Group 5</div>
            <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 24px", fontSize: 17, color: "var(--ink-secondary)" }}>
              {MEMBERS.map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>
        </Reveal>
      </div>
      <HeroIn isStatic={isStatic} delay={0.2} style={{ flex: 1, minWidth: 0 }}>
        <div className="hero" style={{ padding: 18 }}>
          <div style={{ height: 600 }}>
            <AirshedMap isStatic={isStatic} width={830} height={600} candidate={NEW_SITE} minimalLabels />
          </div>
          <div style={{ fontSize: 17, color: "var(--ink-secondary)", margin: "14px 6px 4px", lineHeight: 1.45 }}>
            Three source groups and two PM2.5 reference stations, on the real city and municipal boundaries. Where should one more station go?
          </div>
          <div style={{ fontSize: 14, color: "var(--ink-muted)", margin: "0 6px 2px" }}>Boundaries: NAMRIA and PSA via OCHA COD-AB (CC BY-IGO). Port and La Paz positions approximate. Plumes: northeast monsoon.</div>
        </div>
      </HeroIn>
    </div>
  );
}
