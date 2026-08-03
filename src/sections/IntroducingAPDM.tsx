import { ChevronRight, RefreshCw, Shield, Users, Zap } from "lucide-react";
import { APDMWorkflow } from "../components/APDMWorkflow";
import { ScrollReveal } from "../components/ScrollReveal";

const operatingModelPillars = [
  {
    title: "WHO performs the task",
    items: ["Human", "AI Agent", "Hybrid"],
    icon: Users,
  },
  {
    title: "HOW the task is executed",
    items: ["Automated", "Assisted", "Approval-based"],
    icon: Zap,
  },
  {
    title: "WHEN work happens",
    items: ["Sequentially", "In parallel"],
    icon: RefreshCw,
  },
  {
    title: "HOW execution remains governed",
    items: ["Reviews", "Auditability", "Human accountability"],
    icon: Shield,
  },
];

export function IntroducingAPDM() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="apdm" className="section-padding">
      <div className="mx-auto max-w-6xl">
        {/* APDM Hero — strengthened positioning */}
        <ScrollReveal>
          <div className="rounded-3xl border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 px-8 py-12 text-center md:px-16 md:py-16 dark:border-primary/20 dark:from-primary/10 dark:to-accent/5">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Introducing APDM
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
              The New Operating Model for Work
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              APDM is a reusable operating model for orchestrating work between Humans and AI —
              structuring how enterprise tasks are planned, executed, reviewed, governed, and
              delivered.
            </p>
          </div>
        </ScrollReveal>

        {/* APDM Workflow — lifecycle flowchart */}
        <div className="mt-14">
          <APDMWorkflow />
        </div>

        <ScrollReveal delay={0.05}>
          <div className="mt-8 text-center">
            <button
              onClick={() => scrollTo("apdm-industries")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary/80"
            >
              See cross-domain orchestration
              <ChevronRight size={16} />
            </button>
          </div>
        </ScrollReveal>

        {/* Operating model pillars */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {operatingModelPillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delay={i * 0.08} animation="scale">
                <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                  <Icon className="mb-3 text-primary" size={24} />
                  <h3 className="font-heading text-sm font-bold text-secondary">{pillar.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Definition */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <ScrollReveal animation="slide">
            <div className="rounded-3xl bg-primary p-8 text-white md:p-10">
              <h3 className="font-heading text-2xl font-bold">
                AI does not replace humans.
              </h3>
              <p className="mt-4 text-lg text-white/90">AI removes repetitive work.</p>
              <div className="mt-8 space-y-4">
                {["Context", "Creativity", "Judgment", "Accountability"].map((trait) => (
                  <div
                    key={trait}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3"
                  >
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    <span className="font-medium">Humans provide: {trait}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-xl font-bold text-secondary">What APDM is</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  An enterprise operating model that orchestrates Human + AI collaboration across
                  any domain — not just software delivery.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-secondary">Why APDM exists</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  The bottleneck is no longer keystrokes — it&apos;s judgment and governance.
                  APDM structures how work flows between humans and AI agents.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-secondary">How APDM works</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  Plan, orchestrate, execute, review, govern, and deploy — with clear accountability
                  at every stage of the workflow.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.1}>
          <div className="mt-14 rounded-3xl bg-gray-900 px-8 py-12 text-center text-white dark:bg-gray-800">
            <h3 className="font-heading text-3xl font-bold md:text-4xl">
              Ready to transform how your enterprise works?
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-gray-300">
              Discover how APDM can orchestrate Human + AI collaboration and compound intelligence
              across your organization.
            </p>
            <button
              onClick={() => scrollTo("contact")}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
            >
              Talk To Us
              <ChevronRight size={18} />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
