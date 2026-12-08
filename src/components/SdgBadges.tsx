// UN SDG tiles for the cover, drawn in the official goal colours.
import type { ReactElement } from "react";

type Goal = 3 | 6 | 11 | 13;

const GOALS: Record<Goal, { color: string; title: string[]; icon: ReactElement }> = {
  3: {
    color: "#4C9F38",
    title: ["GOOD HEALTH", "AND WELL-BEING"],
    icon: (
      <g fill="none" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 22 H16 L21 12 L27 32 L32 18 L35 22 H40" />
        <path d="M47 15 c-2-5-9-4-9 2 c0 5 9 10 9 10 s9-5 9-10 c0-6-7-7-9-2z" fill="#fff" stroke="none" />
      </g>
    ),
  },
  6: {
    color: "#26BDE2",
    title: ["CLEAN WATER", "AND SANITATION"],
    icon: (
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M18 6 H44 L40 40 H22 Z" />
        <path d="M31 14 c-4 6-6 9-6 12 a6 6 0 0 0 12 0 c0-3-2-6-6-12z" fill="#fff" stroke="none" />
      </g>
    ),
  },
  11: {
    color: "#FD9D24",
    title: ["SUSTAINABLE", "CITIES AND", "COMMUNITIES"],
    icon: (
      <g fill="#fff">
        <rect x="6" y="20" width="9" height="20" />
        <rect x="17" y="8" width="12" height="32" />
        <rect x="31" y="15" width="10" height="25" />
        <path d="M43 40 V26 L50 20 L57 26 V40 Z" />
        <g fill="#FD9D24">
          <rect x="20" y="12" width="2.5" height="3" /><rect x="24" y="12" width="2.5" height="3" />
          <rect x="20" y="18" width="2.5" height="3" /><rect x="24" y="18" width="2.5" height="3" />
          <rect x="20" y="24" width="2.5" height="3" /><rect x="24" y="24" width="2.5" height="3" />
          <rect x="34" y="20" width="2.5" height="3" /><rect x="34" y="26" width="2.5" height="3" />
          <rect x="48.5" y="31" width="3" height="9" />
        </g>
      </g>
    ),
  },
  13: {
    color: "#3F7E44",
    title: ["CLIMATE", "ACTION"],
    icon: (
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round">
        <path d="M4 23 C14 9 48 9 58 23 C48 37 14 37 4 23 Z" />
        <circle cx="31" cy="23" r="10" />
        <path d="M23 19 c4 1 6-2 9 0 s2 5 6 4 M24 28 c3-2 6 0 8 2" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    ),
  },
};

export default function SdgBadges({ goals, size = 92 }: { goals: Goal[]; size?: number }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12.5,
          fontWeight: 500,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "var(--ink-muted)",
          marginBottom: 12,
        }}
      >
        Aligned UN Sustainable Development Goals
      </div>
      <div style={{ display: "flex", gap: 12 }} aria-label={`UN Sustainable Development Goals ${goals.join(", ")}`}>
        {goals.map((g) => {
          const G = GOALS[g];
          return (
            <svg key={g} width={size} height={size} viewBox="0 0 92 92" role="img" aria-label={`SDG ${g}: ${G.title.join(" ")}`} style={{ borderRadius: 4, display: "block" }}>
              <rect width="92" height="92" fill={G.color} />
              <text x="6" y="27" fill="#fff" fontFamily="var(--font-display)" fontWeight={700} fontSize={g > 9 ? 25 : 27} letterSpacing="-1">
                {g}
              </text>
              <g fill="#fff" fontFamily="var(--font-display)" fontWeight={700} fontSize="6.6">
                {G.title.map((t, i) => (
                  <text key={t} x={g > 9 ? 35 : 23} y={(G.title.length > 2 ? 10 : 13) + i * 7.6}>{t}</text>
                ))}
              </g>
              <g transform="translate(15 40)">{G.icon}</g>
            </svg>
          );
        })}
      </div>
    </div>
  );
}
