import { PodBody, PodCard, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { ORIGIN_TIMELINE } from "../../data/content";
import { POD } from "../../lib/podTheme";

export function PodOrigin() {
  return (
    <PodSection id="origin">
      <div className="mx-auto max-w-4xl">
        <PodSectionHeader eyebrow="Origin story" title="How goAI came to be" align="center" />

        <div className="relative mt-12">
          {/* The spine: left-aligned on mobile, centred from md up. */}
          <div
            className="absolute top-0 left-[1.375rem] h-full w-px md:left-1/2"
            style={{ background: `linear-gradient(180deg, ${POD.sky}55, ${POD.blue}22)` }}
            aria-hidden="true"
          />

          {ORIGIN_TIMELINE.map((event, i) => (
            <FadeIn key={event.title} delay={i * 0.07} y={26}>
              <div
                className={`relative mb-8 flex items-center gap-6 md:mb-10 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden flex-1 md:block" />
                <div
                  className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold text-white md:absolute md:left-1/2 md:-translate-x-1/2"
                  style={{
                    background: POD.blue,
                    border: `1px solid ${POD.sky}`,
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.85rem",
                  }}
                >
                  {i + 1}
                </div>
                <div className="flex-1 md:max-w-md">
                  <PodCard className="p-6">
                    <h3
                      className="font-bold"
                      style={{
                        color: POD.skyPale,
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.05rem",
                      }}
                    >
                      {event.title}
                    </h3>
                    <div className="mt-2">
                      <PodBody>{event.description}</PodBody>
                    </div>
                  </PodCard>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </PodSection>
  );
}
