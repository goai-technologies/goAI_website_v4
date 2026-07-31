import { motion } from "framer-motion";

interface HorizontalRevealPanelProps {
  isOpen: boolean;
  reducedMotion: boolean;
  heading: string;
  description: string;
  headingClassName?: string;
  descriptionClassName?: string;
  viewportClassName?: string;
  verticalAlign?: "top" | "center";
}

const EASE = [0.4, 0, 0.2, 1] as const;

export function HorizontalRevealPanel({
  isOpen,
  reducedMotion,
  heading,
  description,
  headingClassName = "font-heading text-lg font-bold text-secondary",
  descriptionClassName = "text-sm leading-relaxed text-gray-600 dark:text-gray-300",
  viewportClassName = "min-h-[4.5rem]",
  verticalAlign = "top",
}: HorizontalRevealPanelProps) {
  const duration = reducedMotion ? 0.15 : 0.4;
  const viewportClasses = `relative overflow-hidden ${viewportClassName}`;
  const slideAlignClass =
    verticalAlign === "center"
      ? "absolute inset-x-0 inset-y-0 flex items-center will-change-transform"
      : "absolute inset-x-0 top-0 will-change-transform";
  const fadeAlignClass =
    verticalAlign === "center"
      ? "absolute inset-x-0 inset-y-0 flex items-center"
      : "absolute inset-x-0 top-0";

  if (reducedMotion) {
    return (
      <div className={viewportClasses}>
        <motion.div
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration, ease: "easeInOut" }}
          className={fadeAlignClass}
          aria-hidden={isOpen}
        >
          <h3 className={headingClassName}>{heading}</h3>
        </motion.div>
        <motion.div
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration, ease: "easeInOut" }}
          className={fadeAlignClass}
          aria-hidden={!isOpen}
        >
          <p className={descriptionClassName}>{description}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={viewportClasses}>
      <motion.div
        className={slideAlignClass}
        animate={{ x: isOpen ? "-110%" : "0%" }}
        transition={{ duration, ease: EASE }}
        aria-hidden={isOpen}
      >
        <h3 className={headingClassName}>{heading}</h3>
      </motion.div>
      <motion.div
        className={slideAlignClass}
        animate={{ x: isOpen ? "0%" : "110%" }}
        transition={{ duration, ease: EASE }}
        aria-hidden={!isOpen}
      >
        <p className={descriptionClassName}>{description}</p>
      </motion.div>
    </div>
  );
}
