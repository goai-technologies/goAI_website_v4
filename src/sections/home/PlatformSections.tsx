import {
  BarChart3,
  Bot,
  Brain,
  Building2,
  DollarSign,
  Lock,
  Search,
  Shield,
  Target,
  Zap,
} from "lucide-react";
import {
  APDM_PILLS,
  ENTERPRISE_FEATURES,
  HOW_IT_WORKS_STEPS,
  INTEGRATIONS,
  PRPILOT_DASHBOARD,
  STACK_NOTE,
} from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";
import { HorizontalRevealPanel } from "../../components/interaction/HorizontalRevealPanel";
import { useCardReveal } from "../../hooks/useCardReveal";

const stepIcons = {
  target: Target,
  bot: Bot,
  shield: Shield,
  chart: BarChart3,
} as const;

const enterpriseIcons = {
  search: Search,
  dollar: DollarSign,
  building: Building2,
  zap: Zap,
  brain: Brain,
  lock: Lock,
} as const;

const accentBorder: Record<string, string> = {
  cyan: "border-l-cyan-500",
  blue: "border-l-primary",
  purple: "border-l-purple-500",
  green: "border-l-green-500",
};

const accentText: Record<string, string> = {
  cyan: "text-cyan-600 dark:text-cyan-400",
  blue: "text-primary",
  purple: "text-purple-600 dark:text-purple-400",
  green: "text-green-600 dark:text-green-400",
};

const stepTopBorder: Record<string, string> = {
  cyan: "border-t-cyan-500",
  blue: "border-t-primary",
  purple: "border-t-purple-500",
  green: "border-t-green-500",
};

export function PlatformV2() {
  return (
    <section id="platform" className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            The Platform
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Two components.
            <br />
            One operating layer.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            APDM defines the rules of work. PRPilot executes them. Together they give you the
            first governed Human + AI delivery system built for enterprise scale.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid gap-1 overflow-hidden rounded-2xl lg:grid-cols-2">
            <div className="bg-white p-8 dark:bg-gray-800 lg:p-10">
              <p className="text-xs font-bold tracking-widest text-primary uppercase dark:text-accent">
                APDM — Software Delivery Blueprint
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-secondary md:text-3xl">
                The operating rules
                <br />
                for every task
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                Before any code is written, APDM decides four things — and logs every decision
                so you have a full audit trail.
              </p>
              <div className="mt-6 grid gap-1 sm:grid-cols-2">
                {APDM_PILLS.map((pill) => (
                  <div
                    key={pill.key}
                    className={`rounded-lg border-l-[3px] bg-gray-50 p-4 dark:bg-gray-900/50 ${accentBorder[pill.accent]}`}
                  >
                    <p className={`text-[10px] font-bold tracking-widest uppercase ${accentText[pill.accent]}`}>
                      {pill.key}
                    </p>
                    <p className="mt-1 text-sm font-bold text-secondary dark:text-gray-100">
                      {pill.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{pill.values}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm font-semibold text-primary">
                APDM = Operating Model
              </p>
            </div>

            <div className="bg-white p-8 dark:bg-gray-800 lg:p-10">
              <p className="text-xs font-bold tracking-widest text-primary uppercase dark:text-accent">
                PRPilot — Execution Engine
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-secondary md:text-3xl">
                Where agents
                <br />
                actually run work
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                Live orchestration across your full SDLC — from ticket intake through PR merge —
                with a real-time dashboard your team can act on.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-2.5 dark:border-gray-700 dark:bg-gray-900/80">
                  <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
                  <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                    {PRPILOT_DASHBOARD.title}
                  </span>
                  <span className="ml-auto text-[10px] font-semibold tracking-wide text-gray-400 uppercase">
                    Illustrative
                  </span>
                </div>
                <div className="bg-gray-900 p-4 dark:bg-gray-950">
                  <p className="text-sm font-semibold text-gray-100">
                    {PRPILOT_DASHBOARD.greeting}
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {PRPILOT_DASHBOARD.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-lg border border-gray-700 bg-gray-800 p-2.5"
                      >
                        <p className="text-[9px] text-gray-400">{kpi.label}</p>
                        <p className="text-base font-bold text-accent">{kpi.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 space-y-1.5">
                    {PRPILOT_DASHBOARD.runs.map((run) => (
                      <div
                        key={run.id}
                        className="flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            run.status === "live"
                              ? "bg-green-400 animate-orchestration-pulse"
                              : "bg-primary"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="flex-1 text-[10px] text-gray-300">{run.id}</span>
                        <span
                          className={`text-[10px] font-bold ${
                            run.status === "done" ? "text-accent" : "text-green-400"
                          }`}
                        >
                          {run.confidence}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-6 text-sm font-semibold text-primary">
                PRPilot = Execution Engine
              </p>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
            {PRPILOT_DASHBOARD.disclaimer}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function HowItWorksV2() {
  return (
    <section id="how-it-works" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            How It Works
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            From ticket to production.
            <br />
            Governed every step.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            goAI doesn&apos;t replace your tools — it sits above them, orchestrating who does what,
            with full traceability.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid gap-1 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const Icon = stepIcons[step.icon];
              return (
                <div
                  key={step.num}
                  className={`border-t-[3px] bg-white p-7 transition hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700/40 ${stepTopBorder[step.accent]}`}
                >
                  <div
                    className={`mb-5 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${accentText[step.accent]} border-gray-200 dark:border-gray-600`}
                  >
                    {step.num}
                  </div>
                  <Icon className={`mb-4 ${accentText[step.accent]}`} size={24} aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-secondary dark:text-gray-100">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {step.body}
                  </p>
                  <span
                    className={`mt-4 inline-block rounded-md border border-gray-200 px-2.5 py-1 text-[11px] font-semibold dark:border-gray-600 ${accentText[step.accent]}`}
                  >
                    {step.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-7 dark:border-gray-700 dark:bg-gray-800">
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase dark:text-gray-400">
              {STACK_NOTE.label}
            </p>
            <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              goAI sits <strong className="text-secondary dark:text-gray-100">above</strong> your
              tools — not inside them. Copilot, Cursor, Devin, GitHub, Jira, Slack — they become
              components of a governed delivery system. You don&apos;t replace anything. You finally
              gain visibility and control over all of it.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function EnterpriseReadyV2() {
  const {
    expanded,
    reducedMotion,
    handleMouseEnter,
    handleMouseLeave,
    handleClick,
    handleKeyDown,
    handleFocus,
    handleBlur,
  } = useCardReveal();

  return (
    <section id="enterprise" className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            Enterprise-Ready
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Built for the requirements
            <br />
            that block enterprise AI adoption
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Governance, audit, security, and cost control aren&apos;t add-ons — they&apos;re how
            goAI works by default.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid gap-1 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-3">
            {ENTERPRISE_FEATURES.map((feature, i) => {
              const Icon = enterpriseIcons[feature.icon];
              const isOpen = expanded === i;

              return (
                <div
                  key={feature.title}
                  className="h-full bg-white dark:bg-gray-800"
                  onMouseEnter={() => handleMouseEnter(i)}
                  onMouseLeave={() => handleMouseLeave(i)}
                >
                  <button
                    type="button"
                    id={`enterprise-trigger-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`enterprise-panel-${i}`}
                    onClick={() => handleClick(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    onFocus={() => handleFocus(i)}
                    onBlur={(e) => handleBlur(i, e)}
                    className="flex h-full w-full flex-col items-start p-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                  >
                    <Icon
                      className="mb-4 shrink-0 text-primary dark:text-accent"
                      size={24}
                      aria-hidden="true"
                    />
                    <div id={`enterprise-panel-${i}`} className="w-full">
                      <HorizontalRevealPanel
                        isOpen={isOpen}
                        reducedMotion={reducedMotion}
                        heading={feature.title}
                        description={feature.body}
                        headingClassName="font-heading text-lg font-bold text-secondary dark:text-gray-100"
                        descriptionClassName="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                        viewportClassName="min-h-[7.5rem]"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-6 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase dark:text-gray-400">
              Integrates with
            </p>
            <div className="flex flex-wrap gap-2">
              {INTEGRATIONS.map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 transition hover:border-primary/40 hover:text-primary dark:border-gray-600 dark:bg-gray-900/50 dark:text-gray-300 dark:hover:border-accent/40 dark:hover:text-accent"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
