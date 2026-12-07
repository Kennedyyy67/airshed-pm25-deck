import { getMeta, type SlideProps } from "../tokens";
import SlideFrame from "../components/SlideFrame";

interface Ref { n: number; text: string; doi?: string; url?: string }

/** Copied from the reference list in the proposal form (CICT-UGR-F001), same numbering. Only entries cited in this deck. */
export const REFS: Ref[] = [
  { n: 1, text: "World Health Organization, WHO Global Air Quality Guidelines: Particulate Matter (PM2.5 and PM10), Ozone, Nitrogen Dioxide, Sulfur Dioxide and Carbon Monoxide, 2021.", url: "https://www.who.int/publications/i/item/9789240034228" },
  { n: 2, text: "DENR-EMB Region VI, Ambient Air Quality Monitoring Annual Assessment Report for CY2021, 2021.", url: "https://r6.emb.gov.ph/wp-content/uploads/2022/09/ANNUAL-AIR-2021.pdf" },
  { n: 3, text: "DENR, Establishing the Breakpoints for PM2.5 Air Quality Index, DAO 2020-14, 2020.", url: "https://air.emb.gov.ph/denr-administrative-order-on-establishing-breakpoints-for-pm-2-5-air-quality-index-reviewed-and-approved-by-emb/" },
  { n: 4, text: "DENR, Establishing the Provisional National Ambient Air Quality Guideline Values for PM2.5, DAO 2013-13, 2013.", url: "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/69017" },
  { n: 5, text: "DENR-EMB, National Air Quality Status Report 2021, 2021.", url: "https://air.emb.gov.ph/wp-content/uploads/2025/01/NAQSR-2021-v2.pdf" },
  { n: 9, text: "AirGradient, “The low cost air quality sensor harmonization database: Bringing dispersed sensor data together,” 2026.", url: "https://www.airgradient.com/blog/the-low-cost-air-quality-sensor-harmonization-database/" },
  { n: 12, text: "P. Hopke, “Review of receptor modeling methods for source apportionment,” J. Air Waste Manage. Assoc., vol. 66, no. 3, pp. 237–259, 2016.", doi: "10.1080/10962247.2016.1140693" },
  { n: 13, text: "A. Bhardwaj and L. Subramanian, “Identifiability-aware source apportionment in city-scale advection-diffusion systems,” arXiv:2608.00050, 2026.", url: "https://arxiv.org/abs/2608.00050" },
  { n: 14, text: "P. deSouza et al., “Calibrating networks of low-cost air quality sensors,” Atmos. Meas. Tech., vol. 15, no. 21, pp. 6309–6328, 2022.", doi: "10.5194/amt-15-6309-2022" },
  { n: 16, text: "L. Balzano and R. M. Nowak, “Blind calibration of sensor networks,” in Proc. IPSN, 2007, pp. 79–88.", doi: "10.1145/1236360.1236372" },
  { n: 19, text: "R. Levy Zamora et al., “Identifying optimal co-location calibration periods for low-cost sensors,” Atmos. Meas. Tech., vol. 16, no. 1, pp. 169–179, 2023.", doi: "10.5194/amt-16-169-2023" },
  { n: 20, text: "W. Liang and J. Daniels, “What influences low-cost sensor data calibration? A systematic assessment of algorithms, datasets and techniques,” Aerosol Air Qual. Res., vol. 22, no. 9, Art. 220076, 2022.", doi: "10.4209/aaqr.220076" },
  { n: 21, text: "R. L. Thompson and I. Pisso, “A flexible algorithm for network design based on information theory,” Atmos. Meas. Tech., vol. 16, no. 2, pp. 235–246, 2023.", doi: "10.5194/amt-16-235-2023" },
  { n: 23, text: "G. Norris et al., EPA Positive Matrix Factorization (PMF) 5.0 Fundamentals and User Guide, U.S. EPA, EPA/600/R-14/108, 2014.", url: "https://www.epa.gov/sites/default/files/2015-02/documents/pmf_5.0_user_guide.pdf" },
  { n: 27, text: "P. G. Pabroa et al., “Characterization, source apportionment and associated health risk assessment of respirable air particulates in Metro Manila, Philippines,” Atmos. Pollut. Res., vol. 13, no. 4, Art. 101379, 2022.", doi: "10.1016/j.apr.2022.101379" },
  { n: 38, text: "X. Liu et al., “Optimal sensor placement for atmospheric inverse modelling,” in Proc. 2022 IEEE Int. Conf. Big Data, pp. 4848–4853.", doi: "10.1109/BIGDATA55660.2022.10020757" },
  { n: 39, text: "DENR-EMB Region VI, Ambient Air Quality Monitoring Annual Assessment Statistical Report for CY2021, 2021.", url: "https://r6.emb.gov.ph/wp-content/uploads/2022/09/Statistical-Report-2021.pdf" },
  { n: 42, text: "NASA Fire Information for Resource Management System, FIRMS: Area API, 2026.", url: "https://firms.modaps.eosdis.nasa.gov/api/area/" },
  { n: 43, text: "C. Soci et al., “The ERA5 global reanalysis from 1940 to 2022,” Q. J. R. Meteorol. Soc., vol. 150, no. 764, pp. 4014–4048, 2024.", doi: "10.1002/qj.4803" },
  { n: 47, text: "OpenAQ, Open Data on AWS: Quick start, 2026.", url: "https://docs.openaq.org/aws/quick-start" },
  { n: 49, text: "F. Pedregosa et al., “Scikit-learn: Machine learning in Python,” J. Mach. Learn. Res., vol. 12, pp. 2825–2830, 2011." },
  { n: 50, text: "A. F. Stein et al., “NOAA’s HYSPLIT atmospheric transport and dispersion modeling system,” Bull. Amer. Meteorol. Soc., vol. 96, no. 12, pp. 2059–2077, 2015.", doi: "10.1175/BAMS-D-14-00110.1" },
];

function RefItem({ r }: { r: Ref }) {
  const href = r.doi ? `https://doi.org/${encodeURI(r.doi)}` : r.url;
  const label = r.doi ? `doi:${r.doi}` : r.url ? "source link" : "";
  return (
    <li style={{ display: "grid", gridTemplateColumns: "44px 1fr", fontSize: 14.5, lineHeight: 1.38, color: "var(--ink-secondary)", marginBottom: 11 }}>
      <span className="tabular" style={{ color: "var(--accent-ink)" }}>[{r.n}]</span>
      <span>
        {r.text}{" "}
        {href ? <a href={href} target="_blank" rel="noreferrer" style={{ color: "var(--accent-2)", textDecoration: "underline", textUnderlineOffset: 2, overflowWrap: "anywhere" }}>{label}</a> : null}
      </span>
    </li>
  );
}

export default function Slide11References({ isStatic }: SlideProps) {
  const meta = getMeta("11");
  void isStatic;
  const half = Math.ceil(REFS.length / 2);
  return (
    <SlideFrame meta={meta} title="Sources behind every claim" sub={<span style={{ fontSize: 18 }}>IEEE style. Numbers match the proposal form. Links open the DOI or source page.</span>}>
      <div style={{ position: "absolute", left: 0, top: 22, width: 1712, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 64 }}>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>{REFS.slice(0, half).map((r) => <RefItem key={r.n} r={r} />)}</ol>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>{REFS.slice(half).map((r) => <RefItem key={r.n} r={r} />)}</ol>
      </div>
    </SlideFrame>
  );
}
