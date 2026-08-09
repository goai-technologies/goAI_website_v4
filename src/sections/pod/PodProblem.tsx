import {
  Layers,
  MessageSquare,
  Scale,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react";
import { PodBody, PodCard, PodCardTitle, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { PROBLEM_TOPICS } from "../../data/content";
import { HAIRLINE, POD } from "../../lib/podTheme";

const ICONS = {
  scale: Scale,
  settings: Settings,
  layers: Layers,
  "trending-up": TrendingUp,
  "message-square": MessageSquare,
  target: Target,
} as const;

export function PodProblem() {
  return (
    <PodSection id="problem">
      <PodSectionHeader
        eyebrow="The problem"
        title="Industry challenges holding delivery back"
        body={
          <>
            Most companies are asking: &ldquo;Can AI replace people?&rdquo;
            <br />
            <span style={{ color: POD.skyPale, opacity: 1 }}>
              goAI asks: &ldquo;How can AI make teams extraordinary?&rdquo;
            </span>
          </>
        }
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEM_TOPICS.map((topic, i) => {
          const Icon = ICONS[topic.icon];
          return (
            <FadeIn key={topic.title} delay={i * 0.06} y={26}>
              <PodCard className="flex flex-col gap-4 p-7 transition-colors duration-300 hover:!border-[rgba(125,196,240,0.45)]">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(54, 95, 154, 0.3)", border: `1px solid ${HAIRLINE}` }}
                >
                  <Icon size={22} color={POD.sky} aria-hidden="true" />
                </span>
                <PodCardTitle>{topic.title}</PodCardTitle>
                <PodBody>{topic.description}</PodBody>
              </PodCard>
            </FadeIn>
          );
        })}
      </div>
    </PodSection>
  );
}
