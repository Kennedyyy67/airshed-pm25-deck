import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";
import { CountUp, GrowRect, HeroIn, Reveal } from "../components/MotionPrimitives";

/** 2021 98th-percentile PM2.5 at the two stations that measure it, against both 24-hour guidelines. */
function GuidelineChart({ isStatic }: { isStatic: boolean }) {
  const X0 = 190, X1 = 700, MAX = 40;
  const x = (v: number) => X0 + (v / MAX) * (X1 - X0);
  const bars = [{ n: "Leganes", v: 29, y: 70 }, { n: "Univ. of San Agustin", v: 24, y: 150 }];
  return (
    <svg viewBox="0 0 720 270" width="100%" role="img" aria-label="98th-percentile PM2.5 in 2021: Leganes 29, University of San Agustin 24 micrograms per cubic metre, above the WHO 15 and below the Philippine 35 guideline">
      {/* guideline bands */}
      <rect x={x(15)} y="30" width={x(35) - x(15)} height="170" fill="var(--alert-soft)" />
      {bars.map((b) => (
        <g key={b.n}>
          <text x={X0 - 16} y={b.y + 26} textAnchor="end" fontSize="17" fill="var(--ink)" fontWeight="600" style={{ fontFamily: "var(--font-body)" }}>{b.n}</text>
          <GrowRect isStatic={isStatic} delay={0.35 + b.y / 1000} x={X0} y={b.y} width={x(b.v) - X0} height={40} rx={4} fill="var(--accent)" />
          <text x={x(b.v) + 12} y={b.y + 28} fontSize="22" fill="var(--ink)" style={{ fontFamily: "var(--font-mono)" }}>{b.v}</text>
        </g>
      ))}
      <line x1={X0} x2={X0} y1="30" y2="200" stroke="var(--ink)" strokeWidth="1.4" />
      {[{ v: 15, l: "WHO 2021: 15" }, { v: 35, l: "Philippines: 35" }].map((g) => (
        <g key={g.v}>
          <line x1={x(g.v)} x2={x(g.v)} y1="22" y2="208" stroke={g.v === 15 ? "var(--alert)" : "var(--ink-muted)"} strokeWidth="2" strokeDasharray="6 5" />
          <text x={x(g.v)} y="232" textAnchor="middle" fontSize="15" fill={g.v === 15 ? "var(--alert)" : "var(--ink-muted)"} style={{ fontFamily: "var(--font-body)" }}>{g.l}</text>
        </g>
      ))}
      <text x={(x(15) + x(35)) / 2} y="18" textAnchor="middle" fontSize="14" fill="var(--alert)" style={{ fontFamily: "var(--font-body)" }}>graded “Good” or “Fair” nationally, an exceedance under WHO</text>
      <text x={X0} y="262" fontSize="14" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-body)" }}>24-hour PM2.5, µg/m³</text>
    </svg>
  );
}

export default function Slide02Background({ step, isStatic }: SlideProps) {
  const meta = getMeta("02");
  return (
    <SlideFrame meta={meta} title="Iloilo fails the WHO limit, but nobody knows whose PM2.5 it is">
      <HeroIn isStatic={isStatic} delay={0.15} style={{ position: "absolute", left: 0, top: 70, width: 820 }}><div className="hero">
        <div style={{ padding: "30px 36px 30px" }}>
          <div style={{ fontSize: 16, color: "var(--ink-muted)", marginBottom: 10 }}>98th-percentile PM2.5, 2021, graded on both scales<span className="cite">[2][3]</span></div>
          <GuidelineChart isStatic={isStatic} />
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 20 }}>
            <span className="tabular" style={{ fontSize: 84, fontWeight: 500, letterSpacing: "-0.04em", color: "var(--accent-ink)", lineHeight: 1 }}><CountUp to={2.33} decimals={2} isStatic={isStatic} delay={0.5} />×</span>
            <span style={{ fontSize: 20, color: "var(--ink-secondary)", lineHeight: 1.4 }}>the Philippine 24-hour guideline<br />is that many times the WHO limit<span className="cite">[1][4][5]</span></span>
          </div>
        </div>
      </div></HeroIn>

      <div style={{ position: "absolute", left: 920, top: 90, width: 792 }}>
        <Reveal show={step >= 1} isStatic={isStatic}>
          <div className="rule-top">
            <span className="num">01</span>
            <h2 className="h3" style={{ marginTop: 8 }}>The reference record is thin.</h2>
            <p className="p">Only two stations measure PM2.5, and they capture 28% and 18% of hours. The La Paz site, next to the coal plant, measures total particulates only<span className="cite">[2]</span>.</p>
          </div>
        </Reveal>
        <Reveal show={step >= 2} isStatic={isStatic} style={{ marginTop: 48 }}>
          <div className="rule-top">
            <span className="num">02</span>
            <h2 className="h3" style={{ marginTop: 8 }}>Every calibration method assumes a usable reference.</h2>
            <p className="p">The literature needs roughly 1,000 collocated hours, about six weeks of overlap, before calibration pays off<span className="cite">[19][20]</span>. Nobody asks what happens when that overlap does not exist.</p>
          </div>
        </Reveal>
        <Reveal show={step >= 2} isStatic={isStatic} delay={0.12} style={{ marginTop: 56 }}>
          <div className="rule-left rule-accent">
            <div style={{ fontSize: 21, lineHeight: 1.5, color: "var(--ink)" }}>Eleven low-cost sensors already publish hourly PM2.5<span className="cite">[9]</span>. No one has asked whether they can be calibrated at all.</div>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
