import {
  ArrowRight,
  Bot,
  BarChart3,
  Lock,
  Shield,
  TestTube,
  Zap,
} from "lucide-react";
import { VALUE_AFTER, VALUE_BEFORE, VALUE_OUTCOMES } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";

const outcomeIcons = {
  zap: Zap,
  shield: Shield,
  chart: BarChart3,
  bot: Bot,
  test: TestTube,
  lock: Lock,
} as const;

const valueAccent: Record<string, string> = {
  cyan: "text-cyan-600 dark:text-cyan-400",
  green: "text-green-600 dark:text-green-400",
  gold: "text-primary dark:text-accent",
  purple: "text-purple-600 dark:text-purple-400",
  blue: "text-primary",
  red: "text-red-600 dark:text-red-400",
};

export function ValueV2() {
  return (
    <section id="value" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            The Value
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            What changes when you deploy goAI
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Not tool-layer metrics. Business-layer outcomes your leadership team can read and act
            on.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUE_OUTCOMES.map((outcome, i) => {
            const Icon = outcomeIcons[outcome.icon];
            return (
              <ScrollReveal key={outcome.title} delay={i * 0.06} animation="scale">
                <article
                  className="rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-accent/40"
                >
                  <Icon
                    className={`mb-4 ${valueAccent[outcome.accent]}`}
                    size={28}
                    aria-hidden="true"
                  />
                  <p
                    className={`font-heading text-4xl font-bold tracking-tight ${valueAccent[outcome.accent]}`}
                  >
                    {outcome.value}
                  </p>
                  <h3 className="mt-2 font-heading text-base font-bold text-secondary dark:text-gray-100">
                    {outcome.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {outcome.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.15}>
          <h3 className="mt-14 font-heading text-xl font-bold text-secondary md:text-2xl">
            Before and after goAI
          </h3>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
              <p className="text-xs font-bold tracking-widest text-gray-500 uppercase dark:text-gray-400">
                Without goAI
              </p>
              <ul className="mt-5 space-y-3">
                {VALUE_BEFORE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                  >
                    <ArrowRight
                      className="mt-0.5 shrink-0 text-gray-400"
                      size={14}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="hidden items-center justify-center text-2xl text-primary lg:flex"
              aria-hidden="true"
            >
              →
            </div>

            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-8 dark:border-primary/30 dark:bg-primary/10">
              <p className="text-xs font-bold tracking-widest text-primary uppercase dark:text-accent">
                With goAI
              </p>
              <ul className="mt-5 space-y-3">
                {VALUE_AFTER.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-secondary dark:text-gray-100"
                  >
                    <span className="mt-0.5 shrink-0 text-green-500 dark:text-green-400" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
