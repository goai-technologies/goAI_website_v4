import { PodBody, PodCard, PodLabel, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { AUDIENCE_PERSONAS } from "../../data/homepageV2";
import { POD } from "../../lib/podTheme";

export function PodAudience() {
  return (
    <PodSection id="audience" tone="panel">
      <PodSectionHeader
        eyebrow="Who this is for"
        title={
          <>
            Every enterprise leader is being
            <br className="hidden sm:block" /> asked the same impossible question
          </>
        }
        body="You're accountable for AI productivity. But the tools to prove it don't exist yet."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AUDIENCE_PERSONAS.map((persona, i) => (
          <FadeIn key={persona.role} delay={i * 0.08} y={26}>
            <PodCard className="flex flex-col gap-4 p-7">
              <PodLabel>{persona.role}</PodLabel>
              <p
                className="font-medium"
                style={{
                  color: POD.skyPale,
                  lineHeight: 1.4,
                  fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
                }}
              >
                &ldquo;{persona.pain}&rdquo;
              </p>
              <PodBody>{persona.detail}</PodBody>
            </PodCard>
          </FadeIn>
        ))}
      </div>
    </PodSection>
  );
}
