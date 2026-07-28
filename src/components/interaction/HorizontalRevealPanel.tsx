import { motion } from "framer-motion";

interface HorizontalRevealPanelProps {
  isOpen: boolean;
  reducedMotion: boolean;
  heading: string;
  description: string;
  headingClassName?: string;
  descriptionClassName?: string;
}

const EASE = [0.4, 0, 0.2, 1] as const;

export function HorizontalRevealPanel({
  isOpen,
  reducedMotion,
  heading,
  description,
  headingClassName = "font-heading text-lg font-bold text-secondary",
  descriptionClassName = "text-sm leading-relaxed text-gray-600 dark:text-gray-300",
}: HorizontalRevealPanelProps) {
  const duration = reducedMotion ? 0.15 : 0.4;

  if (reducedMotion) {
    return (
      <div className="relative min-h-[4.5rem] overflow-hidden">
        <motion.div
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration, ease: "easeInOut" }}
          className="absolute inset-x-0 top-0"
          aria-hidden={isOpen}
        >
          <h3 className={headingClassName}>{heading}</h3>
        </motion.div>
        <motion.div
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration, ease: "easeInOut" }}
          className="absolute inset-x-0 top-0"
          aria-hidden={!isOpen}
        >
          <p className={descriptionClassName}>{description}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[4.5rem] overflow-hidden">
      <motion.div
        className="absolute inset-x-0 top-0 will-change-transform"
        animate={{ x: isOpen ? "-110%" : "0%" }}
        transition={{ duration, ease: EASE }}
        aria-hidden={isOpen}
      >
        <h3 className={headingClassName}>{heading}</h3>
      </motion.div>
      <motion.div
        className="absolute inset-x-0 top-0 will-change-transform"
        animate={{ x: isOpen ? "0%" : "110%" }}
        transition={{ duration, ease: EASE }}
        aria-hidden={!isOpen}
      >
        <p className={descriptionClassName}>{description}</p>
      </motion.div>
    </div>
  );
}
