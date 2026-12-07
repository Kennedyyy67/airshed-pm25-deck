import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTER, TOTAL_MAIN, type SlideMeta } from "../tokens";
import { MaskLine, useStatic } from "./MotionPrimitives";

interface Props {
  meta: SlideMeta;
  title: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
  label?: string;
}

/**
 * Shared header (Rover SlideHeader grammar): the section label fades up, the title rises out of a mask,
 * the subtitle follows. Static/PDF mode renders everything at rest.
 */
export default function SlideFrame({ meta, title, sub, children, label }: Props) {
  const isStatic = useStatic();
  const t = (delay: number, y = 8) => ({
    initial: isStatic ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: isStatic ? 0 : 0.42, delay: isStatic ? 0 : delay, ease: EASE_ENTER },
  });
  return (
    <div className="slide-pad">
      <motion.div className="counter" {...t(0.3, 0)}>
        {meta.appendix ? (<>Appendix <span style={{ opacity: 0.5 }}>/</span> <b>{meta.code}</b></>) : (<><b>{meta.code}</b> / {TOTAL_MAIN}</>)}
      </motion.div>
      <motion.div className="eyebrow" {...t(0)}><span className="dash" />{label ?? meta.section}</motion.div>
      <h1 className="slide-title"><MaskLine isStatic={isStatic} delay={0.06}>{title}</MaskLine></h1>
      {sub ? <motion.p className="slide-sub" {...t(0.18, 10)}>{sub}</motion.p> : null}
      <div className="body">{children}</div>
    </div>
  );
}
