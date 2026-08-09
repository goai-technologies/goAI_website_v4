import type { CSSProperties, ReactNode } from "react";
import { FadeIn } from "./PodMotion";
import { CARD_FILL, HAIRLINE, PANEL_BG, POD, headingGradient } from "../../lib/podTheme";

interface PodSectionProps {
  id: string;
  children: ReactNode;
  /** "panel" lifts the background a step, for alternating rhythm down the page. */
  tone?: "base" | "panel";
  className?: string;
}

export function PodSection({ id, children, tone = "base", className = "" }: PodSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28 ${className}`}
      style={{ background: tone === "panel" ? PANEL_BG : POD.bg, overflowX: "clip" }}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

interface PodSectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
}

export function PodSectionHeader({
  eyebrow,
  title,
  body,
  align = "left",
}: PodSectionHeaderProps) {
  const centered = align === "center";

  return (
    <FadeIn delay={0} y={30}>
      <div className={centered ? "flex flex-col items-center text-center" : "flex flex-col"}>
        <p
          className="font-semibold uppercase"
          style={{
            color: POD.sky,
            letterSpacing: "0.24em",
            fontSize: "clamp(0.62rem, 0.9vw, 0.78rem)",
          }}
        >
          {eyebrow}
        </p>

        <h2
          className="mt-4 font-black uppercase"
          style={{
            ...headingGradient,
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.9rem, 5.4vw, 4rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
          }}
        >
          {title}
        </h2>

        {body ? (
          <p
            className="mt-5 max-w-2xl font-light"
            style={{
              color: POD.fg,
              opacity: 0.62,
              lineHeight: 1.7,
              fontSize: "clamp(0.9rem, 1.5vw, 1.12rem)",
            }}
          >
            {body}
          </p>
        ) : null}
      </div>
    </FadeIn>
  );
}

interface PodCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function PodCard({ children, className = "", style }: PodCardProps) {
  return (
    <div
      className={`h-full rounded-2xl ${className}`}
      style={{ background: CARD_FILL, border: `1px solid ${HAIRLINE}`, ...style }}
    >
      {children}
    </div>
  );
}

/** Small uppercase label used above values inside cards. */
export function PodLabel({ children, color = POD.sky }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="font-semibold uppercase"
      style={{
        color,
        letterSpacing: "0.2em",
        fontSize: "clamp(0.55rem, 0.85vw, 0.7rem)",
      }}
    >
      {children}
    </span>
  );
}

export function PodBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`font-light ${className}`}
      style={{
        color: POD.fg,
        opacity: 0.62,
        lineHeight: 1.65,
        fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
      }}
    >
      {children}
    </p>
  );
}

export function PodCardTitle({ children }: { children: ReactNode }) {
  return (
    <h3
      className="font-semibold"
      style={{
        color: POD.fg,
        fontFamily: "var(--font-heading)",
        fontSize: "clamp(1rem, 1.7vw, 1.3rem)",
        lineHeight: 1.2,
        letterSpacing: "-0.01em",
      }}
    >
      {children}
    </h3>
  );
}
