import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const EASE = [0.22, 1, 0.36, 1] as const;

const variants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: EASE },
  },
};

/** Slides in from the left (x: -40 → 0) — used for column panels */
const slideVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

/** Slides in from the right (x: 60 → 0) — used for section headings */
const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const slideLeftReducedVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: EASE },
  },
};

type AnimationType = "fade" | "scale" | "slide" | "slideLeft";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  animation?: AnimationType;
  delay?: number;
}

const animationMap: Record<AnimationType, Variants> = {
  fade: variants,
  scale: scaleVariants,
  slide: slideVariants,
  slideLeft: slideLeftVariants,
};

export function ScrollReveal({
  children,
  className = "",
  animation = "fade",
  delay = 0,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const variantsForAnimation =
    animation === "slideLeft" && reducedMotion
      ? slideLeftReducedVariants
      : animationMap[animation];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-80px" }}
      variants={variantsForAnimation}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
