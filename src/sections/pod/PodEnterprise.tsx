import { Brain, Building2, DollarSign, Lock, Search, Zap } from "lucide-react";
import {
  PodBody,
  PodCard,
  PodCardTitle,
  PodLabel,
  PodSection,
  PodSectionHeader,
} from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { INTEGRATION_ITEMS } from "../../data/integrationItems";
import { ENTERPRISE_FEATURES } from "../../data/homepageV2";
import { HAIRLINE, POD } from "../../lib/podTheme";

const ICONS = {
  search: Search,
  dollar: DollarSign,
  building: Building2,
  zap: Zap,
  brain: Brain,
  lock: Lock,
} as const;

function IntegrationChip({ name, logo }: { name: string; logo: string }) {
  return (
    <span
      className="inline-flex h-14 shrink-0 items-center gap-3 rounded-xl px-4"
      style={{ background: "rgba(54, 95, 154, 0.16)", border: `1px solid ${HAIRLINE}` }}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.92]">
        <img src={logo} alt="" className="h-6 w-6 object-contain" loading="lazy" decoding="async" />
      </span>
      <span className="whitespace-nowrap text-sm font-medium" style={{ color: POD.fg }}>
        {name}
      </span>
    </span>
  );
}

export function PodEnterprise() {
  return (
    <PodSection id="enterprise" tone="panel">
      <PodSectionHeader
        eyebrow="Enterprise-ready"
        title={
          <>
            Built for the requirements
            <br />
            that block enterprise AI adoption
          </>
        }
        body="Governance, audit, security, and cost control aren't add-ons — they're how goAI works by default."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENTERPRISE_FEATURES.map((feature, i) => {
          const Icon = ICONS[feature.icon];
          return (
            <FadeIn key={feature.title} delay={i * 0.06} y={26}>
              <PodCard className="flex flex-col gap-4 p-7">
                <Icon size={22} color={POD.sky} aria-hidden="true" />
                <PodCardTitle>{feature.title}</PodCardTitle>
                <PodBody>{feature.body}</PodBody>
              </PodCard>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.15} y={26}>
        <div className="mt-4">
          <PodCard className="flex flex-col gap-5 p-7 sm:p-9">
            <PodLabel color={POD.fg}>Integrates with</PodLabel>
            <div className="overflow-hidden">
              <div className="pod-rail flex w-max items-center gap-3">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex shrink-0 items-center gap-3"
                    aria-hidden={copy === 1 || undefined}
                  >
                    {INTEGRATION_ITEMS.map((item) => (
                      <IntegrationChip key={`${copy}-${item.name}`} {...item} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </PodCard>
        </div>
      </FadeIn>
    </PodSection>
  );
}
