import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { EASE } from "../../lib/podTheme";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
}: FadeInProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MagnetProps {
  children: ReactNode;
  /** Cursor distance, in px beyond the element bounds, that activates the pull. */
  padding?: number;
  /** Higher divides the offset down — 3 means the element travels a third of the cursor delta. */
  strength?: number;
  className?: string;
  style?: CSSProperties;
}

/** Pulls its child toward the cursor while the pointer is nearby. */
export function Magnet({
  children,
  padding = 150,
  strength = 3,
  className,
  style,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    // Coarse pointers have no hover state to track, and the listener would only
    // fire on tap — leave the element at rest.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (event: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);

      const within =
        Math.abs(dx) < rect.width / 2 + padding &&
        Math.abs(dy) < rect.height / 2 + padding;

      setActive(within);
      setOffset(within ? { x: dx / strength, y: dy / strength } : { x: 0, y: 0 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [padding, strength, reducedMotion]);

  return (
    <div ref={ref} className={className} style={style}>
      <div
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: active
            ? "transform 0.3s ease-out"
            : "transform 0.6s ease-in-out",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Char({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {/* Invisible copy reserves layout; the animated copy sits on top. */}
      <span style={{ opacity: 0 }}>{char}</span>
      <motion.span style={{ position: "absolute", left: 0, top: 0, opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

/** Reveals a paragraph character by character as it scrolls through the viewport. */
export function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  const total = text.length;
  let index = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const chars = (
          wordIndex < words.length - 1 ? `${word} ` : word
        ).split("");

        return (
          <span key={wordIndex} style={{ display: "inline-block", whiteSpace: "pre" }}>
            {chars.map((char, charIndex) => {
              const range: [number, number] = [index / total, (index + 1) / total];
              index += 1;
              return (
                <Char
                  key={charIndex}
                  char={char}
                  progress={scrollYProgress}
                  range={range}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
