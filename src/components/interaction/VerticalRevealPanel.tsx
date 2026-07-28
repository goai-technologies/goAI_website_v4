import { motion } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

interface VerticalRevealPanelProps {
  isOpen: boolean;
  reducedMotion: boolean;
  heading: string;
  description: string;
  headingClassName?: string;
  descriptionClassName?: string;
}

const EASE = [0.4, 0, 0.2, 1] as const;

export function VerticalRevealPanel({
  isOpen,
  reducedMotion,
  heading,
  description,
  headingClassName = "font-heading text-[1.4rem] font-bold leading-tight text-white sm:text-[1.5rem]",
  descriptionClassName = "text-sm leading-relaxed text-gray-300 sm:text-base",
}: VerticalRevealPanelProps) {
  const duration = reducedMotion ? 0.15 : 0.4;
  const headingMeasureRef = useRef<HTMLHeadingElement>(null);
  const descriptionMeasureRef = useRef<HTMLParagraphElement>(null);
  const [headingHeight, setHeadingHeight] = useState(48);
  const [descriptionHeight, setDescriptionHeight] = useState(80);

  useLayoutEffect(() => {
    const measure = () => {
      if (headingMeasureRef.current) {
        setHeadingHeight(headingMeasureRef.current.offsetHeight);
      }
      if (descriptionMeasureRef.current) {
        setDescriptionHeight(descriptionMeasureRef.current.offsetHeight);
      }
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (headingMeasureRef.current) observer.observe(headingMeasureRef.current);
    if (descriptionMeasureRef.current) observer.observe(descriptionMeasureRef.current);

    return () => observer.disconnect();
  }, [heading, description]);

  const viewportHeight = isOpen ? descriptionHeight : headingHeight;
  /** Extra offset so description cannot subpixel-peek at the clip edge */
  const hiddenOffset = headingHeight + 8;

  if (reducedMotion) {
    return (
      <div className="relative w-full">
        <div
          className="pointer-events-none invisible absolute top-0 left-0 h-0 w-full overflow-hidden"
          aria-hidden="true"
        >
          <h3 ref={headingMeasureRef} className={headingClassName}>
            {heading}
          </h3>
          <p ref={descriptionMeasureRef} className={descriptionClassName}>
            {description}
          </p>
        </div>
        <div
          className="relative w-full overflow-hidden"
          style={{ height: viewportHeight }}
        >
          {!isOpen ? (
            <h3 className={headingClassName}>{heading}</h3>
          ) : (
            <p className={descriptionClassName}>{description}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {/* Hidden measurers — never visible, not in card layout flow */}
      <div
        className="pointer-events-none invisible absolute top-0 left-0 h-0 w-full overflow-hidden"
        aria-hidden="true"
      >
        <h3 ref={headingMeasureRef} className={headingClassName}>
          {heading}
        </h3>
        <p ref={descriptionMeasureRef} className={descriptionClassName}>
          {description}
        </p>
      </div>

      {/* Clipped content viewport — height equals heading OR description only */}
      <motion.div
        className="relative w-full overflow-hidden"
        initial={false}
        animate={{ height: viewportHeight }}
        transition={{ duration, ease: EASE }}
      >
        {/* Heading layer — rolls up and out on hover */}
        <motion.div
          className="absolute top-0 right-0 left-0 will-change-transform"
          initial={false}
          animate={{ y: isOpen ? -hiddenOffset : 0 }}
          transition={{ duration, ease: EASE }}
          aria-hidden={isOpen}
        >
          <h3 className={headingClassName}>{heading}</h3>
        </motion.div>

        {/* Description layer — starts fully below viewport, rolls up into place */}
        <motion.div
          className="absolute top-0 right-0 left-0 will-change-transform"
          initial={false}
          animate={{ y: isOpen ? 0 : hiddenOffset }}
          transition={{ duration, ease: EASE }}
          aria-hidden={!isOpen}
        >
          <p className={descriptionClassName}>{description}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
