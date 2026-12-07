import { useCallback, useEffect, useMemo, useState, type ComponentType } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { SLIDES, STAGE_H, STAGE_W, type SlideProps } from "./tokens";
import DeckChrome from "./components/DeckChrome";
import LivingBackdrop from "./components/LivingBackdrop";
import { StaticCtx } from "./components/MotionPrimitives";
import { EASE_ENTER } from "./tokens";
import Slide01Cover from "./slides/Slide01Cover";
import Slide02Background from "./slides/Slide02Background";
import Slide03Objectives from "./slides/Slide03Objectives";
import Slide04LiteratureGap from "./slides/Slide04LiteratureGap";
import Slide05Architecture from "./slides/Slide05Architecture";
import Slide06Pipeline from "./slides/Slide06Pipeline";
import Slide07SeparabilityProof from "./slides/Slide07SeparabilityProof";
import Slide08Methodology from "./slides/Slide08Methodology";
import Slide09Feasibility from "./slides/Slide09Feasibility";
import Slide10Prototype from "./slides/Slide10Prototype";
import Slide11References from "./slides/Slide11References";
import { A1Budget, A2Stats, A3Tradeoff, A4Ethics, A5Algorithms } from "./slides/AppendixSlides";

const COMPONENTS: Record<string, ComponentType<SlideProps>> = {
  "01": Slide01Cover, "02": Slide02Background, "03": Slide03Objectives, "04": Slide04LiteratureGap,
  "05": Slide05Architecture, "06": Slide06Pipeline, "07": Slide07SeparabilityProof, "08": Slide08Methodology,
  "09": Slide09Feasibility, "10": Slide10Prototype, "11": Slide11References,
  a1: A1Budget, a2: A2Stats, a3: A3Tradeoff, a4: A4Ethics, a5: A5Algorithms,
};

const params = new URLSearchParams(window.location.search);
const STATIC = params.get("static") === "1";
const PRINT_ALL = params.get("print") === "all";

function indexFromHash(): number {
  const h = window.location.hash.replace("#", "").replace("/", "").toLowerCase();
  const i = SLIDES.findIndex((s) => s.id === h);
  return i >= 0 ? i : 0;
}

export default function App() {
  if (PRINT_ALL) return <PrintAll />;
  return <Deck />;
}

function PrintAll() {
  useEffect(() => {
    document.body.classList.add("print-mode");
    return () => document.body.classList.remove("print-mode");
  }, []);
  return (
    <StaticCtx.Provider value={true}>
    <MotionConfig reducedMotion="always">
      <div className="print-wrap" data-static="true">
        {SLIDES.map((m) => {
          const C = COMPONENTS[m.id];
          return (
            <div key={m.id} className="print-page stage" data-theme={m.theme}>
              <LivingBackdrop theme={m.theme} />
              <C step={m.maxSteps} isStatic />
            </div>
          );
        })}
      </div>
    </MotionConfig>
    </StaticCtx.Provider>
  );
}

function Deck() {
  const [index, setIndex] = useState<number>(indexFromHash);
  const [step, setStep] = useState(0);
  const [grid, setGrid] = useState(false);
  const [scale, setScale] = useState(1);

  const meta = SLIDES[index];

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, "", `${window.location.search}#${meta.id}`);
  }, [meta.id]);

  const next = useCallback(() => {
    if (step < meta.maxSteps) return setStep(step + 1);
    const nxt = SLIDES[index + 1];
    // Q&A appendix is hidden: main flow stops at slide 11
    if (nxt && !(nxt.appendix && !meta.appendix)) {
      setIndex(index + 1);
      setStep(0);
    }
  }, [step, meta, index]);

  const prev = useCallback(() => {
    if (step > 0) return setStep(step - 1);
    if (index > 0) {
      setIndex(index - 1);
      setStep(SLIDES[index - 1].maxSteps);
    }
  }, [step, index]);

  const jump = useCallback((i: number) => {
    setIndex(i);
    setStep(STATIC ? SLIDES[i].maxSteps : 0);
    setGrid(false);
  }, []);

  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " || e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); if (!grid) next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); if (!grid) prev(); }
      else if (e.key === "g" || e.key === "G") setGrid((g) => !g);
      else if (e.key === "f" || e.key === "F") fullscreen();
      else if (e.key === "Escape") setGrid(false);
      else if (e.key === "Home") jump(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, grid, fullscreen, jump]);

  const C = COMPONENTS[meta.id];
  const isStatic = STATIC;
  const shownStep = isStatic ? meta.maxSteps : step;
  const main = useMemo(() => SLIDES.filter((s) => !s.appendix), []);
  const apx = useMemo(() => SLIDES.filter((s) => s.appendix), []);

  return (
    <StaticCtx.Provider value={isStatic}>
    <MotionConfig reducedMotion="user">
      <div className="viewport">
        <div className="stage" data-theme={meta.theme} data-static={isStatic} style={{ transform: `scale(${scale})` }}>
          <LivingBackdrop theme={meta.theme} />
          {/* Rover slide transition: the outgoing slide lifts away, the next one rises in */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={meta.id} style={{ position: "absolute", inset: 0 }}
              initial={isStatic ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={isStatic ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: isStatic ? 0 : 0.28, ease: EASE_ENTER }}>
              <C step={shownStep} isStatic={isStatic} />
            </motion.div>
          </AnimatePresence>
          {!isStatic && <DeckChrome onPrev={prev} onNext={next} onGrid={() => setGrid(true)} onFullscreen={fullscreen} />}
          {grid && (
            <div className="grid-overlay" data-theme="dark" onClick={() => setGrid(false)}>
              <h2>Navigator</h2>
              <div className="hint">Press G or Esc to close. Click any slide to jump.</div>
              <div className="grid-label">Main presentation</div>
              <div className="grid-cells">
                {main.map((s) => (
                  <button key={s.id} className={`grid-cell${s.id === meta.id ? " current" : ""}`} onClick={(e) => { e.stopPropagation(); jump(SLIDES.indexOf(s)); }}>
                    <span className="c">{s.code}</span><span className="t">{s.title}</span><span className="s">{s.section}</span>
                  </button>
                ))}
              </div>
              <div className="grid-label">Hidden Q&A backup</div>
              <div className="grid-cells">
                {apx.map((s) => (
                  <button key={s.id} className={`grid-cell${s.id === meta.id ? " current" : ""}`} onClick={(e) => { e.stopPropagation(); jump(SLIDES.indexOf(s)); }}>
                    <span className="c">{s.code}</span><span className="t">{s.title}</span><span className="s">{s.section}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
    </StaticCtx.Provider>
  );
}
