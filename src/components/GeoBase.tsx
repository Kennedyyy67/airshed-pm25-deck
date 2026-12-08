import { useId } from "react";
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
  const uid = useId().replace(/:/g, "");
  const d = (rings: XY[][]) =>
    rings.map((r) => "M" + r.map(([x, y]) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`).join("L") + "Z").join("");
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}sea`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--sea)" stopOpacity="0.72" />
          <stop offset="100%" stopColor="var(--sea)" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${uid}land`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--surface)" />
          <stop offset="100%" stopColor="var(--land)" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#${uid}sea)`} />
      {/* subtle bathymetric coastline offsets in sea layer */}
      <g fill="none" strokeLinejoin="round">
        {MUNI.map((m) => (
          <path key={`b1-${m.name}`} d={d(m.rings)} stroke="var(--ink)" strokeOpacity="0.025" strokeWidth="18" />
        ))}
        {MUNI.map((m) => (
          <path key={`b2-${m.name}`} d={d(m.rings)} stroke="var(--ink)" strokeOpacity="0.04" strokeWidth="8" />
        ))}
      </g>
      {/* land fill first, then borders, so shared edges are drawn once */}
      {MUNI.map((m) => (
        <path
          key={m.name}
          d={d(m.rings)}
          fill={m.city ? "var(--surface)" : `url(#${uid}land)`}
          fillRule="evenodd"
        />
      ))}
      {barangays && (
        <g fill="none" stroke="var(--hairline-soft)" strokeWidth="0.7" strokeOpacity="0.85">
          {BGY.map((b) => <path key={b.name} d={d(b.rings)} />)}
        </g>
      )}
      {MUNI.map((m) => (
        <path
          key={m.name}
          d={d(m.rings)}
          fill="none"
          stroke={m.city ? "var(--ink-muted)" : "var(--hairline)"}
          strokeOpacity={m.city ? 0.42 : borders ? 0.85 : 0}
          strokeWidth={m.city ? 1.15 : 0.85}
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

export { MUNI };
