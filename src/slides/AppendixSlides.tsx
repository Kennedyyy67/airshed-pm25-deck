import type { ReactNode } from "react";
import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";

const Cite = ({ n }: { n: string }) => <span className="cite">{n}</span>;
const T = { fontFamily: "var(--font-body)" } as const;

/* ---------------- A1 Budget and stack ---------------- */
export function A1Budget(_: SlideProps) {
  const meta = getMeta("a1");
  const rows = [
    { c: "Sensor data", t: <>OpenAQ hourly archive<Cite n="[47]" /></>, r: "Eleven low-cost PM2.5 series" },
    { c: "Reference record", t: <>EMB Region VI tables<Cite n="[2][39]" /></>, r: "Station data, 2016 to 2025" },
    { c: "Fire and wind", t: <>FIRMS VIIRS<Cite n="[42]" />, ERA5<Cite n="[43]" /></>, r: "Sugar-belt fires, hourly wind" },
    { c: "Regional transport", t: <>HYSPLIT back-trajectories<Cite n="[50]" /></>, r: "Where air reaching Iloilo came from" },
    { c: "Analysis", t: <>Python: NumPy, SciPy, scikit-learn<Cite n="[49]" />, statsmodels</>, r: "Criterion, inverse, statistics" },
    { c: "Placement", t: "Python graph routines", r: "Hitting set, greedy and exact" },
  ];
  return (
    <SlideFrame meta={meta} title="Everything runs on free, public tools and data">
      <div className="hero" style={{ position: "absolute", left: 0, top: 64, width: 1130, overflow: "hidden" }}>
        <table className="table">
          <thead><tr><th>Component</th><th>Tool or source</th><th>What it does</th><th>Cost</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.c}>
                <td className="strong">{r.c}</td>
                <td>{r.t}</td>
                <td style={{ fontSize: 18 }}>{r.r}</td>
                <td><span className="chip soft">Free</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ position: "absolute", left: 1230, top: 80, width: 482 }}>
        <div className="rule-top rule-accent">
          <div style={{ fontSize: 17, color: "var(--ink-muted)" }}>Total budget</div>
          <div className="tabular" style={{ fontSize: 52, fontWeight: 500, letterSpacing: "-0.04em", color: "var(--accent-ink)", lineHeight: 1.15, marginTop: 4 }}>under PHP 3,000</div>
          <p className="p">Mainly compute for subsetting the wind reanalysis.</p>
        </div>
        <div className="rule-top" style={{ marginTop: 36 }}>
          <p className="p" style={{ margin: 0 }}>No hardware, no field work, no laboratory, no partner institution. The whole study runs from public records.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- A2 Statistical treatment ---------------- */
export function A2Stats(_: SlideProps) {
  const meta = getMeta("a2");
  const hero = [{ v: "α = 0.05", l: "significance level" }, { v: "200 × 8", l: "subsample draws per coverage level" }, { v: "1,000", l: "bootstrap resamples for coverage statistics" }];
  const blocks: { t: string; d: ReactNode }[] = [
    { t: "Is the verdict correct?", d: "Rate at which the criterion calls a configuration identifiable or not, against known ground truth. The coverage requirement is a median over draws with a bootstrap interval." },
    { t: "Does calibration beat the baselines?", d: "Error on a held-out reference, by paired Wilcoxon signed-rank with the Hodges-Lehmann difference. McNemar’s test on the paired yes-or-no verdicts." },
    { t: "Is the attribution honest?", d: "Source-share error against the known mixture. Interval coverage and width are the primary measures, compared by paired Wilcoxon over mixtures." },
    { t: "Is placement efficient?", d: "Questions answered per station added, the ratio to the exact optimum, and runtime. Resolvable pairs reported as counts with Wilson intervals." },
  ];
  return (
    <SlideFrame meta={meta} title="How we judge each verdict, in plain terms">
      <div className="hero" style={{ position: "absolute", left: 0, top: 56, width: 1712, padding: "28px 44px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 40 }}>
        {hero.map((h) => (
          <div key={h.l}>
            <div className="tabular" style={{ fontSize: 54, fontWeight: 500, letterSpacing: "-0.035em", color: "var(--accent-ink)", lineHeight: 1.1 }}>{h.v}</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", marginTop: 6 }}>{h.l}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, top: 270, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "44px 72px" }}>
        {blocks.map((b, i) => (
          <div key={b.t} className="rule-top">
            <span className="num">0{i + 1}</span>
            <h2 className="h3" style={{ marginTop: 6 }}>{b.t}</h2>
            <p className="p" style={{ fontSize: 18 }}>{b.d}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 14, fontSize: 16, color: "var(--ink-muted)" }}>
        Python with SciPy, scikit-learn<Cite n="[49]" /> and statsmodels. Dummy tables are fixed per objective before any data is run.
      </div>
    </SlideFrame>
  );
}

/* ---------------- A3 Trade-off: speciation vs wind fingerprints ---------------- */
function SpeciationPanel() {
  const species = [{ n: "SO₄", h: 70 }, { n: "EC", h: 46 }, { n: "K", h: 34 }, { n: "Fe", h: 22 }, { n: "Na", h: 28 }, { n: "OC", h: 58 }];
  return (
    <svg viewBox="0 0 340 280" width="100%" role="img" aria-label="Chemical speciation: a filter goes to a laboratory analyzer that returns element profiles">
      <circle cx="58" cy="80" r="38" fill="var(--hairline-soft)" stroke="var(--ink-muted)" strokeWidth="1.5" />
      <circle cx="58" cy="80" r="26" fill="var(--ink-muted)" fillOpacity="0.25" />
      <text x="58" y="140" textAnchor="middle" fontSize="14" fill="var(--ink-secondary)" style={T}>filter</text>
      <path d="M104,80 L150,80" stroke="var(--ink-muted)" strokeWidth="1.6" strokeDasharray="4 4" />
      <rect x="156" y="44" width="150" height="72" rx="8" fill="var(--surface)" stroke="var(--ink-muted)" strokeWidth="1.5" />
      <rect x="170" y="58" width="56" height="10" rx="2" fill="var(--hairline)" /><rect x="170" y="76" width="90" height="10" rx="2" fill="var(--hairline)" /><circle cx="284" cy="64" r="6" fill="var(--hairline)" />
      <text x="231" y="140" textAnchor="middle" fontSize="14" fill="var(--ink-secondary)" style={T}>elemental analyzer</text>
      <line x1="30" y1="256" x2="320" y2="256" stroke="var(--ink)" strokeWidth="1.2" />
      {species.map((s, i) => (
        <g key={s.n}>
          <rect x={40 + i * 46} y={256 - s.h} width="28" height={s.h} rx="2" fill="var(--ink-muted)" fillOpacity="0.45" />
          <text x={54 + i * 46} y="274" textAnchor="middle" fontSize="12" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>{s.n}</text>
        </g>
      ))}
    </svg>
  );
}

function WindPanel() {
  // polar PM2.5-by-wind-direction lobes pointing to the source bearings
  const cx = 170, cy = 140;
  const lobes = [{ a: 20, r: 108 }, { a: -70, r: 84 }, { a: 160, r: 40 }, { a: 100, r: 34 }, { a: -150, r: 30 }];
  const lobe = (a: number, r: number) => {
    const t = (a * Math.PI) / 180, w = 0.32;
    const p = (ang: number, rr: number) => `${(cx + rr * Math.cos(ang)).toFixed(1)},${(cy - rr * Math.sin(ang)).toFixed(1)}`;
    return `M${cx},${cy} L${p(t - w, r * 0.85)} Q${p(t, r * 1.25)} ${p(t + w, r * 0.85)} Z`;
  };
  return (
    <svg viewBox="0 0 340 280" width="100%" role="img" aria-label="Wind fingerprint: PM2.5 by wind direction forms lobes pointing at each source">
      {[40, 80, 120].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="var(--hairline)" />)}
      {Array.from({ length: 8 }, (_, i) => {
        const t = ((i * 45 + 22.5) * Math.PI) / 180;
        return <line key={i} x1={cx} y1={cy} x2={cx + 120 * Math.cos(t)} y2={cy - 120 * Math.sin(t)} stroke="var(--hairline)" />;
      })}
      {lobes.map((l, i) => <path key={i} d={lobe(l.a, l.r)} fill="var(--accent)" fillOpacity={i < 2 ? 0.55 : 0.25} stroke="var(--accent)" />)}
      <text x={cx} y="14" textAnchor="middle" fontSize="13" fill="var(--ink-muted)" style={{ fontFamily: "var(--font-mono)" }}>N</text>
      <text x={cx} y="276" textAnchor="middle" fontSize="14" fill="var(--ink-secondary)" style={T}>PM2.5 by wind direction</text>
    </svg>
  );
}

export function A3Tradeoff(_: SlideProps) {
  const meta = getMeta("a3");
  return (
    <SlideFrame meta={meta} title="Why wind fingerprints instead of chemical speciation?">
      <div className="hero" style={{ position: "absolute", left: 0, top: 56, width: 1000, padding: "28px 36px 26px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 40 }}>
          <div>
            <SpeciationPanel />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, marginTop: 8 }}>Chemical speciation</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", lineHeight: 1.45 }}>Strong chemistry. Needs filters, a lab and an analyzer.</div>
          </div>
          <div>
            <WindPanel />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, marginTop: 8 }}>Wind fingerprint</div>
            <div style={{ fontSize: 17, color: "var(--ink-secondary)", lineHeight: 1.45 }}>Works on mass-only data the network already has.</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 1100, top: 62, width: 612, display: "flex", flexDirection: "column", gap: 34 }}>
        <div className="rule-top">
          <h2 className="h3">Speciation is the expensive branch.</h2>
          <p className="p" style={{ fontSize: 18 }}>Factorization methods like PMF<Cite n="[23]" /> work best with species profiles, as in Metro Manila<Cite n="[27]" />. We cannot run a laboratory.</p>
        </div>
        <div className="rule-top">
          <h2 className="h3">Wind direction is free and hourly.</h2>
          <p className="p" style={{ fontSize: 18 }}>Receptor modeling turns direction-resolved PM2.5 into source shares<Cite n="[12]" />, using reanalysis wind<Cite n="[43]" />.</p>
        </div>
        <div className="rule-top rule-accent">
          <h2 className="h3">The cost: some pairs can’t be split.</h2>
          <p className="p" style={{ fontSize: 18 }}>Sources on the same bearing share a fingerprint. We merge them openly, and placement is how we pay that cost down.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ---------------- A4 Ethics, privacy, scope ---------------- */
export function A4Ethics(_: SlideProps) {
  const meta = getMeta("a4");
  const pillars = [
    { t: "Beneficence", d: "Attribution names regulated facilities, so it is framed as guidance for reducing exposure, not an accusation. Every share carries its uncertainty interval." },
    { t: "Justice", d: "Household cooking is reported because leaving it out would misstate exposure. It is framed as a case for clean cooking access, not blame." },
    { t: "Privacy and integrity", d: "Only public monitoring and satellite data, with provenance on every field. Negative results and refusals are published. AI use is declared on the form." },
  ];
  const inScope = ["Metro Iloilo airshed: Iloilo City, Leganes, Oton, San Joaquin", "Public and regional-office records, 2016 to 2025", "Synthetic corpora where the true answer is known"];
  const outScope = ["Field work, laboratory work and chemical speciation", "Any personally identifying data", "Regulatory enforcement against any facility"];
  return (
    <SlideFrame meta={meta} title="Ethics, privacy and what is out of scope">
      <div style={{ position: "absolute", left: 0, top: 56, width: 1712, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 56 }}>
        {pillars.map((p, i) => (
          <div key={p.t} className="rule-top">
            <span className="num">0{i + 1}</span>
            <h2 className="h3" style={{ marginTop: 6 }}>{p.t}</h2>
            <p className="p" style={{ fontSize: 18 }}>{p.d}</p>
          </div>
        ))}
      </div>
      <div className="hero" style={{ position: "absolute", left: 0, top: 380, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        {[{ h: "In scope", l: inScope, c: "var(--accent-ink)" }, { h: "Explicitly outside scope", l: outScope, c: "var(--ink-muted)" }].map((col, k) => (
          <div key={col.h} style={{ padding: "28px 40px 30px", borderLeft: k ? "1px solid var(--hairline-soft)" : "none" }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: col.c }}>{col.h}</div>
            {col.l.map((t) => <div key={t} style={{ fontSize: 20, color: "var(--ink)", padding: "12px 0", borderTop: "1px solid var(--hairline-soft)", marginTop: 12 }}>{t}</div>)}
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ---------------- A5 Algorithms and data structures ---------------- */
export function A5Algorithms(_: SlideProps) {
  const meta = getMeta("a5");
  type Tag = "Applied" | "Adapted" | "Proposed";
  const rows: { s: string; a: ReactNode; r: string; tag: Tag }[] = [
    { s: "Harmonization", a: "Hash join on station and sensor keys, with a provenance record per field", r: "Five schemas into one tiered table", tag: "Adapted" },
    { s: "Coverage audit", a: "Interval intersection of valid hours, indexed by site and month", r: "Collocated hours per site, month, season", tag: "Applied" },
    { s: "Calibration identifiability", a: "Rank and singular-value test on the calibration design matrix under the missingness pattern", r: "Coverage requirement, or a refusal", tag: "Proposed" },
    { s: "Lagged inverse", a: <>Non-negative least squares over a wind-sector by lag basis<Cite n="[12][13]" /></>, r: "Source activity with uncertainty", tag: "Adapted" },
    { s: "Separability", a: <>Pairwise coherence and ray distance, source bearing vs. sector width<Cite n="[13]" /></>, r: "Which pairs must be merged", tag: "Adapted" },
    { s: "Station placement", a: "Hitting set by greedy set cover (ln q + 1 bound); exact optimum by branch-and-bound", r: "Site answering the most open questions", tag: "Proposed" },
    { s: "WHO re-grading", a: <>Day-by-day threshold audit under both scales<Cite n="[1][4]" /></>, r: "Ten-year record re-graded, no model", tag: "Applied" },
  ];
  return (
    <SlideFrame meta={meta} title="Algorithms and data structures behind each verdict"
      sub="The inverse model is not our contribution. Our contribution is deciding when calibration is impossible, and where one station fixes it.">
      <div className="hero" style={{ position: "absolute", left: 0, top: 36, width: 1712, overflow: "hidden" }}>
        <table className="table">
          <thead><tr><th>Pipeline stage</th><th>Data structure or algorithm</th><th>Runtime role</th><th>Contribution</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.s} className={r.tag === "Proposed" ? "hl" : ""}>
                <td className="strong" style={{ padding: "12px 22px", fontSize: 18 }}>{r.s}</td>
                <td className={r.tag === "Proposed" ? "strong accent" : "strong"} style={{ padding: "12px 22px", fontSize: 17 }}>{r.a}</td>
                <td style={{ padding: "12px 22px", fontSize: 17 }}>{r.r}</td>
                <td style={{ padding: "12px 22px" }}><span className={`chip${r.tag === "Proposed" ? " accent" : ""}`}>{r.tag}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 4, borderTop: "1px solid var(--hairline-soft)", paddingTop: 14, fontSize: 17, color: "var(--ink-secondary)" }}>
        <b style={{ color: "var(--ink)" }}>One-liner:</b> our contribution is an identifiability criterion and a hitting-set placement, built on rank tests and greedy set cover, evaluated against blind, collocated and information-theoretic baselines<Cite n="[16][14][21][38]" />.
      </div>
    </SlideFrame>
  );
}
