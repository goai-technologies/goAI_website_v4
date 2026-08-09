import { BarChart3, Bot, Shield, Target } from "lucide-react";
import {
  PodBody,
  PodCard,
  PodCardTitle,
  PodLabel,
  PodSection,
  PodSectionHeader,
} from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { HOW_IT_WORKS_STEPS, STACK_NOTE } from "../../data/homepageV2";
import { POD, accentOf } from "../../lib/podTheme";

const ICONS = {
  target: Target,
  bot: Bot,
  shield: Shield,
  chart: BarChart3,
} as const;

export function PodHowItWorks() {
  return (
    <PodSection id="how-it-works">
      <PodSectionHeader
        eyebrow="How it works"
        title={
          <>
            From ticket to production.
            <br />
            Governed every step.
          </>
        }
        body="goAI doesn't replace your tools — it sits above them, orchestrating who does what, with full traceability."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS_STEPS.map((step, i) => {
          const Icon = ICONS[step.icon];
          const accent = accentOf(step.accent);

          return (
            <FadeIn key={step.title} delay={i * 0.07} y={26}>
              <PodCard
                className="flex flex-col gap-4 p-7"
                style={{ borderTop: `3px solid ${accent}` }}
              >
                <div className="flex items-baseline justify-between">
                  <Icon size={22} color={accent} aria-hidden="true" />
                  <span
                    className="font-black"
                    style={{
                      color: POD.fg,
                      opacity: 0.18,
                      fontFamily: "var(--font-heading)",
                      fontSize: "2rem",
                      lineHeight: 1,
                    }}
                  >
                    {step.num}
                  </span>
                </div>
                <PodCardTitle>{step.title}</PodCardTitle>
                <PodBody className="flex-1">{step.body}</PodBody>
                <span
                  className="inline-block w-fit rounded-md px-2.5 py-1"
                  style={{
                    color: accent,
                    border: `1px solid ${accent}44`,
                    fontSize: "0.66rem",
                    fontWeight: 600,
                  }}
                >
                  {step.tag}
                </span>
              </PodCard>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.15} y={26}>
        <div className="mt-4">
          <PodCard className="p-7 sm:p-9">
            <PodLabel color={POD.fg}>{STACK_NOTE.label}</PodLabel>
            <p
              className="mt-3 font-light"
              style={{
                color: POD.fg,
                opacity: 0.72,
                lineHeight: 1.7,
                fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
              }}
            >
              goAI sits <strong style={{ color: POD.skyPale, fontWeight: 600 }}>above</strong> your
              tools — not inside them. Copilot, Cursor, Devin, GitHub, Jira, Slack — they become
              components of a governed delivery system. You don&apos;t replace anything. You finally
              gain visibility and control over all of it.
            </p>
          </PodCard>
        </div>
      </FadeIn>
    </PodSection>
  );
}
