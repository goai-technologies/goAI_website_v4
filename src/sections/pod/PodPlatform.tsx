import type { ReactNode } from "react";
import {
  PodBody,
  PodCard,
  PodLabel,
  PodSection,
  PodSectionHeader,
} from "../../components/pod/PodLayout";
import { FadeIn } from "../../components/pod/PodMotion";
import { APDM_PILLS, PRPILOT_DASHBOARD } from "../../data/homepageV2";
import { HAIRLINE, POD, accentOf } from "../../lib/podTheme";

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h3
      className="mt-3 font-bold"
      style={{
        color: POD.skyPale,
        fontFamily: "var(--font-heading)",
        fontSize: "clamp(1.35rem, 2.6vw, 2rem)",
        lineHeight: 1.1,
        letterSpacing: "-0.02em",
      }}
    >
      {children}
    </h3>
  );
}

function ApdmColumn() {
  return (
    <PodCard className="p-7 sm:p-9">
      <PodLabel>APDM — Software Delivery Blueprint</PodLabel>
      <ColumnHeading>
        The operating rules
        <br />
        for every task
      </ColumnHeading>
      <div className="mt-4">
        <PodBody>
          Before any task is done, APDM decides four things — and logs every decision so you have a
          full audit trail.
        </PodBody>
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {APDM_PILLS.map((pill) => (
          <div
            key={pill.key}
            className="rounded-xl p-4"
            style={{
              background: "rgba(6, 11, 20, 0.5)",
              borderLeft: `3px solid ${accentOf(pill.accent)}`,
            }}
          >
            <p
              className="font-bold uppercase"
              style={{
                color: accentOf(pill.accent),
                letterSpacing: "0.18em",
                fontSize: "0.62rem",
              }}
            >
              {pill.key}
            </p>
            <p className="mt-1 text-sm font-semibold" style={{ color: POD.fg }}>
              {pill.title}
            </p>
            <p className="mt-1 text-xs" style={{ color: POD.fg, opacity: 0.5 }}>
              {pill.values}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm font-semibold" style={{ color: POD.sky }}>
        APDM = Operating Model
      </p>
    </PodCard>
  );
}

function PrPilotColumn() {
  return (
    <PodCard className="p-7 sm:p-9">
      <PodLabel>PRPilot — Execution Engine</PodLabel>
      <ColumnHeading>
        Where agents
        <br />
        actually run work
      </ColumnHeading>
      <div className="mt-4">
        <PodBody>
          Live orchestration across your full workflow — from ticket intake through PR merge — with a
          real-time dashboard your team can act on.
        </PodBody>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl" style={{ border: `1px solid ${HAIRLINE}` }}>
        <div
          className="flex items-center gap-2 px-4 py-2.5"
          style={{ background: "rgba(6, 11, 20, 0.8)", borderBottom: `1px solid ${HAIRLINE}` }}
        >
          <span className="h-2 w-2 rounded-full" style={{ background: POD.gold }} aria-hidden="true" />
          <span className="h-2 w-2 rounded-full" style={{ background: POD.sky }} aria-hidden="true" />
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: POD.fg, opacity: 0.35 }}
            aria-hidden="true"
          />
          <span className="ml-2 text-xs" style={{ color: POD.fg, opacity: 0.55 }}>
            {PRPILOT_DASHBOARD.title}
          </span>
          <span
            className="ml-auto font-semibold uppercase"
            style={{ color: POD.fg, opacity: 0.4, fontSize: "0.6rem", letterSpacing: "0.1em" }}
          >
            Illustrative
          </span>
        </div>

        <div className="p-4" style={{ background: "rgba(6, 11, 20, 0.95)" }}>
          <p className="text-sm font-semibold" style={{ color: POD.fg }}>
            {PRPILOT_DASHBOARD.greeting}
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {PRPILOT_DASHBOARD.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-lg p-2.5"
                style={{ background: "rgba(54, 95, 154, 0.18)", border: `1px solid ${HAIRLINE}` }}
              >
                <p style={{ color: POD.fg, opacity: 0.5, fontSize: "0.56rem" }}>{kpi.label}</p>
                <p className="text-base font-bold" style={{ color: POD.gold }}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-col gap-1.5">
            {PRPILOT_DASHBOARD.runs.map((run) => (
              <div
                key={run.id}
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{ background: "rgba(54, 95, 154, 0.18)", border: `1px solid ${HAIRLINE}` }}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    run.status === "live" ? "animate-orchestration-pulse" : ""
                  }`}
                  style={{ background: run.status === "live" ? POD.sky : POD.gold }}
                  aria-hidden="true"
                />
                <span className="flex-1" style={{ color: POD.fg, opacity: 0.7, fontSize: "0.62rem" }}>
                  {run.id}
                </span>
                <span
                  className="font-bold"
                  style={{
                    color: run.status === "done" ? POD.gold : POD.sky,
                    fontSize: "0.62rem",
                  }}
                >
                  {run.confidence}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold" style={{ color: POD.sky }}>
        PRPilot = Execution Engine
      </p>
    </PodCard>
  );
}

export function PodPlatform() {
  return (
    <PodSection id="platform" tone="panel">
      <PodSectionHeader
        eyebrow="The platform"
        title={
          <>
            Two components.
            <br />
            One operating layer.
          </>
        }
        body="AI Pod Delivery Model (APDM) defines the rules of work. PRPilot executes them. Together they give you the first governed Human + AI delivery system built for enterprise scale."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <FadeIn delay={0.05} y={26}>
          <ApdmColumn />
        </FadeIn>
        <FadeIn delay={0.12} y={26}>
          <PrPilotColumn />
        </FadeIn>
      </div>

      <p className="mt-5 text-center text-xs" style={{ color: POD.fg, opacity: 0.45 }}>
        {PRPILOT_DASHBOARD.disclaimer}
      </p>
    </PodSection>
  );
}
