import { ArrowRight, Cpu, Layers } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";

export function APDMPrPilot() {
  return (
    <section
      id="apdm-prpilot"
      className="section-padding bg-surface"
      aria-labelledby="apdm-prpilot-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Architecture
          </p>
          <h2
            id="apdm-prpilot-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            Operating Model + Execution Engine
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-10">
            {/* APDM block */}
            <div className="w-full max-w-xs rounded-3xl border-2 border-primary/25 bg-white p-8 text-center shadow-sm dark:border-primary/35 dark:bg-gray-800">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Layers className="text-primary" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-bold text-primary">APDM</h3>
              <p className="mt-1 text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                Operating Model
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                Defines how Human + AI work should be structured, orchestrated, reviewed,
                governed, and delivered.
              </p>
            </div>

            {/* Connector */}
            <div className="flex items-center justify-center" aria-hidden="true">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 font-heading text-2xl font-bold text-primary">
                +
              </div>
            </div>

            {/* PRPilot block */}
            <div className="w-full max-w-xs rounded-3xl border-2 border-accent/30 bg-white p-8 text-center shadow-sm dark:border-accent/40 dark:bg-gray-800">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15">
                <Cpu className="text-primary" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-bold text-primary">PRPilot</h3>
              <p className="mt-1 text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                Execution Engine
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                Executes and operationalizes APDM workflows — turning orchestration models into
                governed, repeatable outcomes.
              </p>
            </div>
          </div>

          {/* Flow diagram */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-heading font-semibold">
              <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-primary">Structure</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
              <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-primary">Orchestrate</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
              <span className="rounded-lg bg-accent/15 px-3 py-1.5 text-primary">Execute</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
              <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-primary">Govern</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
              <span className="rounded-lg bg-accent/15 px-3 py-1.5 text-primary">Deliver</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
