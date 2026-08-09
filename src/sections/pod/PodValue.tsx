import { ArrowRight, BarChart3, Bot, Check, Lock, Shield, TestTube, Zap } from "lucide-react";
import {
  PodBody,
  PodCard,
  PodCardTitle,
  PodLabel,
  PodSection,
  PodSectionHeader,
} from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { VALUE_AFTER, VALUE_BEFORE, VALUE_OUTCOMES } from "../../data/homepageV2";
import { POD, accentOf } from "../../lib/podTheme";

const ICONS = {
  zap: Zap,
  shield: Shield,
  chart: BarChart3,
  bot: Bot,
  test: TestTube,
  lock: Lock,
} as const;

export function PodValue() {
  return (
    <PodSection id="value">
      <PodSectionHeader
        eyebrow="The value"
        title="What changes when you deploy goAI"
        body="Not tool-layer metrics. Business-layer outcomes your leadership team can read and act on."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {VALUE_OUTCOMES.map((outcome, i) => {
          const Icon = ICONS[outcome.icon];
          const accent = accentOf(outcome.accent);

          return (
            <FadeIn key={outcome.title} delay={i * 0.06} y={26}>
              <PodCard className="flex flex-col gap-3 p-7">
                <Icon size={24} color={accent} aria-hidden="true" />
                <p
                  className="font-black"
                  style={{
                    color: accent,
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2rem, 4vw, 2.75rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {outcome.value}
                </p>
                <PodCardTitle>{outcome.title}</PodCardTitle>
                <PodBody>{outcome.description}</PodBody>
              </PodCard>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.12} y={26}>
        <h3
          className="mt-14 font-bold uppercase"
          style={{
            color: POD.skyPale,
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)",
            letterSpacing: "-0.01em",
          }}
        >
          Before and after goAI
        </h3>
      </FadeIn>

      <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <FadeIn delay={0.16} y={26}>
          <PodCard className="p-7 sm:p-8">
            <PodLabel color={POD.fg}>Without goAI</PodLabel>
            <ul className="mt-5 flex flex-col gap-3">
              {VALUE_BEFORE.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ArrowRight
                    size={14}
                    color={POD.fg}
                    className="mt-1 shrink-0 opacity-40"
                    aria-hidden="true"
                  />
                  <PodBody>{item}</PodBody>
                </li>
              ))}
            </ul>
          </PodCard>
        </FadeIn>

        <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
          <ArrowRight size={26} color={POD.sky} />
        </div>

        <FadeIn delay={0.22} y={26}>
          <PodCard
            className="p-7 sm:p-8"
            style={{ background: "rgba(54, 95, 154, 0.22)", border: `1px solid ${POD.blue}` }}
          >
            <PodLabel>With goAI</PodLabel>
            <ul className="mt-5 flex flex-col gap-3">
              {VALUE_AFTER.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={15} color={POD.gold} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p
                    className="font-light"
                    style={{
                      color: POD.fg,
                      opacity: 0.85,
                      lineHeight: 1.65,
                      fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
                    }}
                  >
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </PodCard>
        </FadeIn>
      </div>
    </PodSection>
  );
}
