import { FadeIn } from "../../components/pod/PodMotion";
import { POD_CAPABILITIES } from "../../data/podExperience";
import { CARD_RADIUS, POD } from "../../lib/podTheme";

const numberGradient = {
  background: `linear-gradient(180deg, ${POD.blue} 0%, ${POD.sky} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
} as const;

export function PodCapabilities() {
  return (
    <section
      id="capabilities"
      className="relative px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32"
      style={{
        background: "#FFFFFF",
        borderTopLeftRadius: CARD_RADIUS,
        borderTopRightRadius: CARD_RADIUS,
      }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase sm:mb-20 md:mb-28"
          style={{
            color: POD.deep,
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(3rem, 12vw, 160px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          Capabilities
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {POD_CAPABILITIES.map((capability, i) => (
          <FadeIn key={capability.n} delay={i * 0.08} y={30}>
            <div
              className="flex items-start gap-5 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{
                borderTop: "1px solid rgba(10, 21, 38, 0.14)",
                borderBottom:
                  i === POD_CAPABILITIES.length - 1
                    ? "1px solid rgba(10, 21, 38, 0.14)"
                    : "none",
              }}
            >
              <span
                className="shrink-0 font-black"
                style={{
                  ...numberGradient,
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.5rem, 10vw, 140px)",
                  lineHeight: 0.85,
                }}
              >
                {capability.n}
              </span>

              <div className="flex flex-col gap-3 pt-1">
                <h3
                  className="font-semibold uppercase"
                  style={{
                    color: POD.deep,
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1rem, 2.2vw, 2.1rem)",
                    lineHeight: 1.12,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {capability.name}
                </h3>

                <p
                  className="max-w-2xl font-light"
                  style={{
                    color: POD.deep,
                    opacity: 0.62,
                    lineHeight: 1.65,
                    fontSize: "clamp(0.85rem, 1.6vw, 1.2rem)",
                  }}
                >
                  {capability.description}
                </p>

                <ul className="mt-1 flex flex-wrap gap-2">
                  {capability.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        color: POD.blue,
                        background: "rgba(54, 95, 154, 0.09)",
                        border: "1px solid rgba(54, 95, 154, 0.2)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
