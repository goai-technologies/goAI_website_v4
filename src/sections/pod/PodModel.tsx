import type { CSSProperties, ReactNode } from "react";
import { PodCta } from "../../components/pod/PodButtons";
import { AnimatedText, FadeIn } from "../../components/pod/PodMotion";
import { POD_MODEL_PILLARS, POD_MODEL_STORY } from "../../data/podExperience";
import { POD, headingGradient } from "../../lib/podTheme";

function Glyph({
  children,
  style,
  delay,
  x,
}: {
  children: ReactNode;
  style: CSSProperties;
  delay: number;
  x: number;
}) {
  return (
    <FadeIn
      delay={delay}
      x={x}
      y={0}
      duration={0.9}
      className="pointer-events-none absolute hidden sm:block"
      style={style}
    >
      {children}
    </FadeIn>
  );
}

/** Radial spokes — the pod: one core, many contributors. */
function PodGlyph() {
  return (
    <svg viewBox="0 0 100 100" width="100%" opacity="0.7" aria-hidden="true">
      <circle cx="50" cy="50" r="34" fill="none" stroke={POD.slate} strokeWidth="1.5" />
      <circle cx="50" cy="50" r="12" fill={POD.blue} opacity="0.8" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line
            key={angle}
            x1={50 + 12 * Math.cos(rad)}
            y1={50 + 12 * Math.sin(rad)}
            x2={50 + 34 * Math.cos(rad)}
            y2={50 + 34 * Math.sin(rad)}
            stroke={POD.skyPale}
            strokeWidth="1"
            opacity="0.6"
          />
        );
      })}
    </svg>
  );
}

/** A checkerboard — the routing matrix: human, agent, hybrid. */
function MatrixGlyph() {
  return (
    <svg viewBox="0 0 100 100" width="100%" opacity="0.7" aria-hidden="true">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={22 + col * 20}
            y={22 + row * 20}
            width="14"
            height="14"
            rx="3"
            fill={(row + col) % 2 ? POD.blue : "none"}
            stroke={POD.slate}
            strokeWidth="1"
          />
        )),
      )}
    </svg>
  );
}

/** Nested peaks — compounding velocity inside a fixed envelope. */
function VelocityGlyph() {
  return (
    <svg viewBox="0 0 100 100" width="100%" opacity="0.65" aria-hidden="true">
      <path d="M20 78 L50 22 L80 78 Z" fill="none" stroke={POD.skyPale} strokeWidth="1.5" />
      <path d="M35 78 L50 50 L65 78 Z" fill={POD.gold} opacity="0.6" />
    </svg>
  );
}

/** Descending bars — effort falling sprint over sprint. */
function EffortGlyph() {
  return (
    <svg viewBox="0 0 100 100" width="100%" opacity="0.65" aria-hidden="true">
      {[26, 40, 54, 68].map((y, i) => (
        <rect
          key={y}
          x="20"
          y={y}
          width={60 - i * 12}
          height="7"
          rx="3.5"
          fill={i === 0 ? POD.sky : POD.slate}
          opacity={i === 0 ? 0.85 : 0.6}
        />
      ))}
    </svg>
  );
}

export function PodModel() {
  return (
    <section
      id="model"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10"
      style={{ background: POD.bg, overflowX: "clip" }}
    >
      <Glyph delay={0.1} x={-80} style={{ top: "4%", left: "2%", width: "clamp(96px, 14vw, 210px)" }}>
        <PodGlyph />
      </Glyph>
      <Glyph delay={0.15} x={80} style={{ top: "4%", right: "2%", width: "clamp(96px, 14vw, 210px)" }}>
        <MatrixGlyph />
      </Glyph>
      <Glyph delay={0.25} x={-80} style={{ bottom: "8%", left: "4%", width: "clamp(84px, 12vw, 180px)" }}>
        <VelocityGlyph />
      </Glyph>
      <Glyph delay={0.3} x={80} style={{ bottom: "8%", right: "4%", width: "clamp(90px, 13vw, 220px)" }}>
        <EffortGlyph />
      </Glyph>

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-center font-black uppercase"
            style={{
              ...headingGradient,
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 12vw, 160px)",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            The model
          </h2>
        </FadeIn>

        <AnimatedText
          text={POD_MODEL_STORY}
          className="text-center font-medium"
          style={{
            color: POD.fg,
            lineHeight: 1.65,
            maxWidth: 580,
            fontSize: "clamp(1rem, 2vw, 1.3rem)",
          }}
        />

        <div className="grid w-full max-w-4xl grid-cols-2 gap-px overflow-hidden lg:grid-cols-4"
          style={{ background: "rgba(215, 226, 234, 0.14)", borderRadius: 20 }}
        >
          {POD_MODEL_PILLARS.map((pillar, i) => (
            <FadeIn key={pillar.label} delay={0.08 * i} y={20} style={{ background: POD.bg }}>
              <div className="flex h-full flex-col gap-2 px-5 py-6 sm:px-6 sm:py-8">
                <span
                  className="font-semibold uppercase"
                  style={{
                    color: POD.skyPale,
                    letterSpacing: "0.08em",
                    fontSize: "clamp(0.8rem, 1.3vw, 1rem)",
                  }}
                >
                  {pillar.label}
                </span>
                <span
                  className="font-light"
                  style={{
                    color: POD.fg,
                    opacity: 0.6,
                    lineHeight: 1.5,
                    fontSize: "clamp(0.72rem, 1.1vw, 0.9rem)",
                  }}
                >
                  {pillar.note}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-14 sm:mt-16 md:mt-20">
        <FadeIn delay={0.1} y={20}>
          <PodCta label="See how a pod works" href="#how-it-works" />
        </FadeIn>
      </div>
    </section>
  );
}
