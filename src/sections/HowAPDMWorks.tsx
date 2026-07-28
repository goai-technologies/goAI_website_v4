import { Bot, Brain, RefreshCw, Shield, Sparkles, Zap } from "lucide-react";
import { APDM_CHARACTERISTICS, IMPACT_METRICS } from "../data/content";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { HorizontalRevealPanel } from "../components/interaction/HorizontalRevealPanel";
import { ScrollReveal } from "../components/ScrollReveal";
import { useCardReveal } from "../hooks/useCardReveal";

const icons = [Bot, Brain, Zap, Sparkles, RefreshCw, Shield];

export function HowAPDMWorks() {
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
    <section id="how-apdm-works" className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Methodology
          </p>
          <h2 className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl">
            How APDM Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-300">
            Six pillars that make Human + AI orchestration measurable, repeatable, and
            enterprise-ready.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APDM_CHARACTERISTICS.map((item, i) => {
            const Icon = icons[i];
            const isOpen = expanded === i;

            return (
              <ScrollReveal key={item.title} delay={i * 0.07} animation="scale">
                <div
                  className={`h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors duration-300 dark:bg-gray-800 ${
                    isOpen
                      ? "border-primary/30 shadow-md dark:border-accent/30"
                      : "border-gray-100 hover:shadow-md dark:border-gray-700"
                  }`}
                  onMouseEnter={() => handleMouseEnter(i)}
                  onMouseLeave={() => handleMouseLeave(i)}
                >
                  <button
                    type="button"
                    id={`apdm-topic-trigger-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`apdm-topic-panel-${i}`}
                    onClick={() => handleClick(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    onFocus={() => handleFocus(i)}
                    onBlur={(e) => handleBlur(i, e)}
                    className="flex h-full w-full flex-col items-start p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                  >
                    <Icon className="mb-4 shrink-0 text-primary" size={28} />
                    <div id={`apdm-topic-panel-${i}`} className="w-full">
                      <HorizontalRevealPanel
                        isOpen={isOpen}
                        reducedMotion={reducedMotion}
                        heading={item.title}
                        description={item.description}
                      />
                    </div>
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-14">
          <ScrollReveal>
            <h3 className="text-center font-heading text-3xl font-bold text-secondary md:text-4xl">
              APDM impact at a glance
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600 dark:text-gray-300">
              Production outcomes from engagements with global enterprises running real workloads at
              scale.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {IMPACT_METRICS.map((metric, i) => (
              <ScrollReveal key={metric.label} delay={i * 0.08} animation="scale">
                <div className="rounded-2xl border border-primary/10 bg-primary/5 p-8 text-center dark:border-primary/20 dark:bg-primary/10">
                  <p className="font-heading text-4xl font-bold text-primary md:text-5xl">
                    <AnimatedCounter
                      value={metric.value}
                      prefix={metric.prefix ?? ""}
                      suffix={metric.suffix}
                      format={metric.format ?? "default"}
                    />
                  </p>
                  <p className="mt-3 text-sm font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
                    {metric.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
