import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PodArtifact } from "../../components/pod/PodArtifact";
import { PodGhostButton } from "../../components/pod/PodButtons";
import { FadeIn } from "../../components/pod/PodMotion";
import { POD_PROJECTS, type PodProject } from "../../data/podExperience";
import { CARD_RADIUS, POD, headingGradient } from "../../lib/podTheme";

const ARTIFACT_RADIUS = "clamp(20px, 3vw, 34px)";

function MetaBlock({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span
        className="font-light uppercase"
        style={{
          color: POD.sky,
          opacity: 0.85,
          letterSpacing: "0.2em",
          fontSize: "clamp(0.55rem, 0.85vw, 0.7rem)",
        }}
      >
        {label}
      </span>
      <p
        className="font-light"
        style={{
          color: POD.fg,
          opacity: 0.62,
          lineHeight: 1.55,
          fontSize: "clamp(0.72rem, 1.1vw, 0.95rem)",
        }}
      >
        {body}
      </p>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: PodProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cards further up the stack shrink as later cards slide over them.
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="sticky flex items-center justify-center" style={{ top: "5rem", height: "88vh" }}>
      <motion.div
        className="w-full p-4 sm:p-6 md:p-8"
        style={{
          scale,
          top: `${index * 28}px`,
          position: "relative",
          borderRadius: CARD_RADIUS,
          border: `2px solid ${POD.fg}`,
          background: POD.bg,
        }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black"
              style={{
                ...headingGradient,
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.25rem, 7vw, 96px)",
                lineHeight: 0.85,
              }}
            >
              {project.n}
            </span>
            <div className="flex flex-col gap-1">
              <span
                className="font-light uppercase"
                style={{
                  color: POD.fg,
                  opacity: 0.55,
                  letterSpacing: "0.2em",
                  fontSize: "clamp(0.6rem, 1vw, 0.8rem)",
                }}
              >
                {project.kind}
              </span>
              <h3
                className="font-semibold uppercase"
                style={{
                  color: POD.fg,
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1rem, 2.2vw, 1.9rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.01em",
                }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <PodGhostButton label="Talk to us" href="#pilot" />
        </div>

        <div className="mb-4 grid gap-4 sm:mb-6 sm:grid-cols-2 sm:gap-8">
          <MetaBlock label="Challenge" body={project.challenge} />
          <MetaBlock label="Outcome" body={project.outcome} />
        </div>

        <div className="flex gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4" style={{ width: "40%" }}>
            <PodArtifact
              scene={project.scenes[0]}
              height="clamp(72px, 12vw, 170px)"
              radius={ARTIFACT_RADIUS}
              label={`${project.name} — architecture view`}
            />
            <PodArtifact
              scene={project.scenes[1]}
              height="clamp(88px, 17vw, 250px)"
              radius={ARTIFACT_RADIUS}
              label={`${project.name} — delivery view`}
            />
          </div>
          <div style={{ width: "60%" }}>
            <PodArtifact
              scene={project.scenes[2]}
              height="clamp(176px, 29.7vw, 436px)"
              radius={ARTIFACT_RADIUS}
              label={`${project.name} — system view`}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function PodWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      className="relative z-10 px-4 py-20 sm:px-6 sm:py-24 md:px-10 md:py-28"
      style={{
        background: POD.bg,
        borderTopLeftRadius: CARD_RADIUS,
        borderTopRightRadius: CARD_RADIUS,
        marginTop: "clamp(-3.5rem, -5vw, -2.5rem)",
      }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-10 text-center font-black uppercase sm:mb-14"
          style={{
            ...headingGradient,
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(3rem, 12vw, 160px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          Work
        </h2>
      </FadeIn>

      <div ref={ref} className="mx-auto max-w-6xl">
        {POD_PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.n}
            project={project}
            index={i}
            total={POD_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
