import { BGY, MUNI, type XY } from "../geo/iloiloGeo";

/** Real PSGC boundaries (km about Plaza Libertad) drawn into an SVG with the caller's projection. */
interface Props {
  px: (x: number) => number;
  py: (y: number) => number;
  width: number;
  height: number;
  /** draw barangay lines inside the City of Iloilo */
  barangays?: boolean;
  /** draw municipal borders */
  borders?: boolean;
}

export default function GeoBase({ px, py, width, height, barangays = false, borders = true }: Props) {
  const d = (rings: XY[][]) => rings.map((r) => "M" + r.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join("L") + "Z").join("");
  return (
    <g>
      <rect width={width} height={height} fill="var(--sea)" />
      {/* land fill first, then borders, so shared edges are drawn once */}
      {MUNI.map((m) => <path key={m.name} d={d(m.rings)} fill="var(--land)" fillRule="evenodd" />)}
      {barangays && (
        <g fill="none" stroke="var(--hairline-soft)" strokeWidth="0.8">
          {BGY.map((b) => <path key={b.name} d={d(b.rings)} />)}
        </g>
      )}
      {MUNI.map((m) => (
        <path key={m.name} d={d(m.rings)} fill="none" stroke={m.city ? "var(--ink-muted)" : "var(--hairline)"} strokeOpacity={m.city ? 0.55 : borders ? 1 : 0} strokeWidth={m.city ? 1.4 : 1} strokeLinejoin="round" />
      ))}
    </g>
  );
}

export { MUNI };
