import { Quote } from "lucide-react";
import { PodBody, PodCard, PodLabel, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { TRUST_SIGNALS } from "../../data/content";
import { FEATURED_TESTIMONIAL, PROOF_METRICS } from "../../data/homepageV2";
import { POD, headingGradient } from "../../lib/podTheme";

export function PodTestimonials() {
  return (
    <PodSection id="testimonials" tone="panel">
      <PodSectionHeader
        eyebrow="In production"
        title={
          <>
            Real enterprise delivery.
            <br />
            Real results.
          </>
        }
        body="Not a demo environment. Not a research prototype. goAI is running in production at enterprise clients today."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_METRICS.map((metric, i) => (
          <FadeIn key={metric.label} delay={i * 0.06} y={24}>
            <PodCard className="flex flex-col items-center gap-2 px-6 py-9 text-center">
              <p
                className="font-black"
                style={{
                  ...headingGradient,
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                {metric.value}
              </p>
              <p className="text-sm font-medium" style={{ color: POD.fg, opacity: 0.65 }}>
                {metric.label}
              </p>
            </PodCard>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.15} y={26}>
        <blockquote className="relative mt-4 overflow-hidden">
          <PodCard className="p-9 md:p-12">
            <Quote
              className="absolute top-6 left-8 opacity-10"
              size={80}
              color={POD.sky}
              aria-hidden="true"
            />
            <p
              className="relative z-10 font-light"
              style={{
                color: POD.fg,
                opacity: 0.88,
                lineHeight: 1.7,
                fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)",
              }}
            >
              &ldquo;{FEATURED_TESTIMONIAL.quote}&rdquo;
            </p>
            <footer
              className="relative z-10 mt-8 pt-6"
              style={{ borderTop: "1px solid rgba(215, 226, 234, 0.13)" }}
            >
              <cite className="not-italic">
                <p className="font-semibold" style={{ color: POD.skyPale }}>
                  {FEATURED_TESTIMONIAL.attribution}
                </p>
                <p className="mt-1 text-sm" style={{ color: POD.fg, opacity: 0.55 }}>
                  {FEATURED_TESTIMONIAL.company}
                </p>
                <span
                  className="mt-3 inline-block rounded-md px-2.5 py-1 font-bold uppercase"
                  style={{
                    color: POD.gold,
                    background: "rgba(247, 209, 7, 0.1)",
                    border: "1px solid rgba(247, 209, 7, 0.28)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  {FEATURED_TESTIMONIAL.badge}
                </span>
              </cite>
            </footer>
          </PodCard>
        </blockquote>
      </FadeIn>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {TRUST_SIGNALS.map((signal, i) => (
          <FadeIn key={signal.theme} delay={i * 0.07} y={24}>
            <PodCard className="flex flex-col gap-3 p-7">
              <PodLabel>{signal.theme}</PodLabel>
              <PodBody>{signal.feedback}</PodBody>
            </PodCard>
          </FadeIn>
        ))}
      </div>
    </PodSection>
  );
}
