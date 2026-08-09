import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { POD, ctaGradient } from "../../lib/podTheme";

interface PodCtaProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** Primary gradient CTA — deep navy through brand blue into light blue. */
export function PodCta({
  label = "Talk to us",
  href,
  onClick,
  className = "",
}: PodCtaProps) {
  const classes =
    "rounded-full text-white font-semibold uppercase whitespace-nowrap px-7 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base inline-block text-center " +
    className;

  const style = {
    letterSpacing: "0.1em",
    background: ctaGradient,
    boxShadow: `0px 4px 4px rgba(54, 95, 154, 0.3), 4px 4px 12px ${POD.blueMid} inset`,
    outline: "2px solid #FFFFFF",
    outlineOffset: "-3px",
    border: "none",
    cursor: "pointer",
  } as const;

  if (href) {
    return (
      <a href={href} className={classes} style={style}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" className={classes} style={style} onClick={onClick}>
      {label}
    </button>
  );
}

interface PodGhostButtonProps {
  label?: string;
  href?: string;
}

/** Secondary outline button with a trailing arrow. */
export function PodGhostButton({
  label = "Read the case",
  href,
}: PodGhostButtonProps) {
  const classes =
    "rounded-full font-medium uppercase px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm inline-flex items-center gap-2 transition-colors duration-200";

  const style = {
    letterSpacing: "0.15em",
    border: `2px solid ${POD.fg}`,
    color: POD.fg,
    background: "transparent",
    cursor: "pointer",
  } as const;

  const content = (
    <>
      {label}
      <ArrowUpRight size={16} aria-hidden="true" />
    </>
  );

  const hoverProps = {
    onMouseEnter: (e: MouseEvent<HTMLElement>) => {
      e.currentTarget.style.background = "rgba(125, 196, 240, 0.14)";
    },
    onMouseLeave: (e: MouseEvent<HTMLElement>) => {
      e.currentTarget.style.background = "transparent";
    },
  };

  if (href) {
    return (
      <a href={href} className={classes} style={style} {...hoverProps}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} style={style} {...hoverProps}>
      {content}
    </button>
  );
}
