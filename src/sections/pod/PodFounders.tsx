import { ExternalLink, Trophy } from "lucide-react";
import { PodBody, PodCard, PodSection, PodSectionHeader } from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { LinkedInIcon } from "../../components/SocialIcons";
import { FOUNDERS } from "../../data/content";
import { HAIRLINE, POD } from "../../lib/podTheme";

const ACHIEVEMENTS = [
  "Google Agentic AI Hackathon 2025 — 1st Place, 57,000+ global entries",
  "STARTUP WORLD-CUP 2026 TOP 10",
  "LOWE'S Connect 2026 event invitee",
] as const;

export function PodFounders() {
  return (
    <PodSection id="founders" tone="panel">
      <PodSectionHeader
        eyebrow="Leadership"
        title="The people behind goAI"
        body="We didn't set out to build a services company. We set out to end the need for one."
        align="center"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FOUNDERS.map((leader, i) => (
          <FadeIn key={leader.name} delay={i * 0.07} y={26}>
            <PodCard className="group flex h-full flex-col overflow-hidden">
              <div
                className="p-6 pb-0"
                style={{
                  background: "linear-gradient(135deg, rgba(54, 95, 154, 0.25), rgba(247, 209, 7, 0.05))",
                }}
              >
                <div
                  className="mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl"
                  style={{ border: `1px solid ${POD.sky}44` }}
                >
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={200}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7 pt-5 text-center">
                <h3
                  className="font-bold"
                  style={{
                    color: POD.skyPale,
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.05rem",
                  }}
                >
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: POD.sky }}>
                  {leader.role}
                </p>
                <div className="mt-4 flex-1">
                  <PodBody>{leader.biography}</PodBody>
                </div>
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-semibold transition-opacity duration-200 hover:opacity-70"
                  style={{ color: POD.sky }}
                  aria-label={`Connect with ${leader.name} on LinkedIn`}
                >
                  <LinkedInIcon size={16} />
                  Connect on LinkedIn
                  <ExternalLink size={12} />
                </a>
              </div>
            </PodCard>
          </FadeIn>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {ACHIEVEMENTS.map((achievement, i) => (
          <FadeIn key={achievement} delay={i * 0.07} y={22}>
            <PodCard className="flex items-start gap-4 p-6">
              <Trophy size={26} color={POD.gold} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p
                className="font-semibold"
                style={{
                  color: POD.fg,
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.9rem",
                  lineHeight: 1.4,
                }}
              >
                {achievement}
              </p>
            </PodCard>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2} y={20}>
        <p
          className="mx-auto mt-6 max-w-2xl pt-2 text-center font-light"
          style={{
            color: POD.fg,
            opacity: 0.55,
            lineHeight: 1.65,
            fontSize: "0.9rem",
            borderTop: `1px solid ${HAIRLINE}`,
            paddingTop: "1.5rem",
          }}
        >
          Serial founders with two prior enterprise SaaS exits. Bootstrapped to production revenue
          without outside capital.
        </p>
      </FadeIn>
    </PodSection>
  );
}
