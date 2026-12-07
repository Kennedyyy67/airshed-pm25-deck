import { animate, motion } from "framer-motion";
import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { EASE_ENTER } from "../tokens";

/** True when the deck renders for print/PDF (?static=1 or print=all): every motion jumps to its end state. */
export const StaticCtx = createContext(false);
export const useStatic = () => useContext(StaticCtx);

/** Opacity of a click-step item before its step arrives (Rover grammar: visible but dimmed, never hidden). */
export const DIM = 0.16;

interface RevealProps {
  show: boolean;
  isStatic: boolean;
  delay?: number;
  y?: number;
  duration?: number;
  /** hide completely instead of dimming while waiting for its step */
  hide?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Calm-sharp reveal: <=16px travel, zero bounce. A step item rises in dimmed with the slide and lights up
 * on its click; `data-on` lets CSS switch its rule to the accent. Static mode renders fully shown.
 */
export function Reveal({ show, isStatic, delay = 0, y = 14, duration = 0.48, hide = false, className, style, children }: RevealProps) {
  const visible = isStatic || show;
  return (
    <motion.div
      className={className ? `rv ${className}` : "rv"}
      data-on={visible}
      style={style}
      initial={isStatic ? false : { opacity: 0, y }}
      animate={{ opacity: visible ? 1 : hide ? 0 : DIM, y: visible || !hide ? 0 : y }}
      transition={{ duration: isStatic ? 0 : duration, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    >
      {children}
    </motion.div>
  );
}

/** The one bright element entering: slides in from the right and settles from 96% scale (Rover cover hero). */
export function HeroIn({ isStatic, delay = 0.1, style, children }: { isStatic: boolean; delay?: number; style?: CSSProperties; children: ReactNode }) {
  return (
    <motion.div
      style={style}
      initial={isStatic ? false : { opacity: 0, scale: 0.96, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: isStatic ? 0 : 0.65, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line reveal used on titles. */
export function MaskLine({ isStatic, delay = 0, children }: { isStatic: boolean; delay?: number; children: ReactNode }) {
  return (
    <span style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em" }}>
      <motion.span
        style={{ display: "block" }}
        initial={isStatic ? false : { y: "105%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: isStatic ? 0 : 0.62, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Draw-on line for SVG paths (pathLength animation). */
export function DrawPath({
  d, show, isStatic, stroke, strokeWidth = 2, dash, delay = 0, opacity = 1, duration = 0.8, className,
}: {
  d: string; show: boolean; isStatic: boolean; stroke: string; strokeWidth?: number; dash?: string; delay?: number; opacity?: number; duration?: number; className?: string;
}) {
  const visible = isStatic || show;
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={dash}
      strokeLinecap="round"
      className={className}
      initial={isStatic ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: visible ? 1 : 0, opacity: visible ? opacity : 0 }}
      transition={{ duration: isStatic ? 0 : duration, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    />
  );
}

/** Fade for SVG groups. */
export function FadeG({ show, isStatic, delay = 0, to = 1, children }: { show: boolean; isStatic: boolean; delay?: number; to?: number; children: ReactNode }) {
  const visible = isStatic || show;
  return (
    <motion.g
      initial={isStatic ? false : { opacity: 0 }}
      animate={{ opacity: visible ? to : 0 }}
      transition={{ duration: isStatic ? 0 : 0.5, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    >
      {children}
    </motion.g>
  );
}

/** SVG group that pops in from its own centre (markers, dots, check marks). */
export function PopG({ show = true, isStatic, delay = 0, children }: { show?: boolean; isStatic: boolean; delay?: number; children: ReactNode }) {
  const visible = isStatic || show;
  return (
    <motion.g
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={isStatic ? false : { opacity: 0, scale: 0.4 }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.4 }}
      transition={{ duration: isStatic ? 0 : 0.42, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    >
      {children}
    </motion.g>
  );
}

/** SVG bar that grows from its left edge to `width`. */
export function GrowRect({ show = true, isStatic, delay = 0, width, ...rest }: { show?: boolean; isStatic: boolean; delay?: number; width: number } & Omit<SVGProps<SVGRectElement>, "width" | "ref">) {
  const visible = isStatic || show;
  return (
    <motion.rect
      {...(rest as object)}
      initial={isStatic ? false : { width: 0 }}
      animate={{ width: visible ? width : 0 }}
      transition={{ duration: isStatic ? 0 : 0.8, delay: isStatic ? 0 : delay, ease: EASE_ENTER }}
    />
  );
}

/** A number that counts up to its value once, on slide entry. Static mode prints the final value. */
export function CountUp({ to, decimals = 0, isStatic, delay = 0.3, duration = 1.1, format }: { to: number; decimals?: number; isStatic: boolean; delay?: number; duration?: number; format?: (v: string) => string }) {
  const [v, setV] = useState(isStatic ? to : 0);
  useEffect(() => {
    if (isStatic || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    const c = animate(0, to, { duration, delay, ease: EASE_ENTER, onUpdate: setV });
    return () => c.stop();
  }, [to, isStatic, delay, duration]);
  const s = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <>{format ? format(s) : s}</>;
}
