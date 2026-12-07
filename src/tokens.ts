export type SlideTheme = "light" | "dark";

export interface SlideMeta {
  id: string; // hash id, e.g. "01" or "a1"
  code: string; // display code, e.g. "01" or "A1"
  section: string; // CICT-UGR-F001 section label
  title: string; // short title for navigator
  theme: SlideTheme;
  maxSteps: number; // number of click-steps after the first render
  appendix: boolean;
}

export const TOTAL_MAIN = 11;

export const SLIDES: SlideMeta[] = [
  { id: "01", code: "01", section: "Cover", title: "Calibration identifiability and sensor placement", theme: "light", maxSteps: 0, appendix: false },
  { id: "02", code: "02", section: "Background and problem", title: "Iloilo fails WHO, but whose PM2.5 is it?", theme: "light", maxSteps: 2, appendix: false },
  { id: "03", code: "03", section: "Objectives", title: "What we set out to do", theme: "light", maxSteps: 2, appendix: false },
  { id: "04", code: "04", section: "Related literature", title: "Where the literature stops", theme: "light", maxSteps: 2, appendix: false },
  { id: "05", code: "05", section: "System architecture", title: "Four public streams, one gated pipeline", theme: "light", maxSteps: 4, appendix: false },
  { id: "06", code: "06", section: "System pipeline", title: "Every stage passes a verdict", theme: "light", maxSteps: 4, appendix: false },
  { id: "07", code: "07", section: "Core mechanism proof", title: "Why one station splits two sources", theme: "dark", maxSteps: 3, appendix: false },
  { id: "08", code: "08", section: "Methodology and testing plan", title: "Three test grids with known truth", theme: "light", maxSteps: 3, appendix: false },
  { id: "09", code: "09", section: "Feasibility, risk gates and cost", title: "Four checks before we commit", theme: "light", maxSteps: 4, appendix: false },
  { id: "10", code: "10", section: "Prototype and mockup", title: "The placement sandbox", theme: "light", maxSteps: 1, appendix: false },
  { id: "11", code: "11", section: "References", title: "References", theme: "light", maxSteps: 0, appendix: false },
  { id: "a1", code: "A1", section: "Q&A: budget and tech stack", title: "Budget and open-source stack", theme: "light", maxSteps: 0, appendix: true },
  { id: "a2", code: "A2", section: "Q&A: statistical treatment", title: "Statistical treatment", theme: "light", maxSteps: 0, appendix: true },
  { id: "a3", code: "A3", section: "Q&A: main trade-off", title: "Wind fingerprints vs. chemical speciation", theme: "light", maxSteps: 0, appendix: true },
  { id: "a4", code: "A4", section: "Q&A: ethics, privacy and scope", title: "Ethics, privacy and scope", theme: "light", maxSteps: 0, appendix: true },
  { id: "a5", code: "A5", section: "Q&A: algorithms and data structures", title: "Algorithms and data structures", theme: "light", maxSteps: 0, appendix: true },
];

export const STAGE_W = 1920;
export const STAGE_H = 1080;
export const EASE_ENTER: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface SlideProps {
  step: number;
  isStatic: boolean;
}

export const getMeta = (id: string): SlideMeta => {
  const m = SLIDES.find((s) => s.id === id);
  if (!m) throw new Error(`Unknown slide ${id}`);
  return m;
};
