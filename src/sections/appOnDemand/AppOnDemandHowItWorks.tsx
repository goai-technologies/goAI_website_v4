import { motion } from "framer-motion";
import { APP_ON_DEMAND_STEPS } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

function StepNode({ index }: { index: number }) {
  return (
    <motion.div
      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-accent bg-white font-heading text-sm font-bold text-primary md:h-12 md:w-12 md:text-base dark:bg-gray-900"
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.1 }}
    >
      {index + 1}
    </motion.div>
  );
}

function StepCard({ step }: { step: (typeof APP_ON_DEMAND_STEPS)[number] }) {
  const details = "details" in step ? step.details : undefined;

  return (
    <div className="flex h-full min-h-[9.5rem] flex-col rounded-2xl border border-primary/15 bg-white p-6 shadow-sm md:h-[10.75rem] md:min-h-[10.75rem] dark:border-primary/25 dark:bg-gray-800">
      <p className="text-xs font-semibold tracking-widest text-primary uppercase">
        {step.step} — {step.title}
      </p>
      <p className="mt-3 flex-1 text-gray-600 dark:text-gray-300">{step.description}</p>
      <div className="mt-4 min-h-[1.75rem]">
        {details && (
          <ul className="flex flex-wrap gap-2">
            {details.map((detail) => (
              <li
                key={detail}
                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function AppOnDemandHowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-surface scroll-mt-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">How It Works</p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            From ticket to store
          </h2>
        </ScrollReveal>

        <div className="relative mt-12">
          <div
            className="absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/30 via-accent/50 to-primary/30 md:top-6 md:bottom-6 md:left-1/2"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6 md:gap-7">
            {APP_ON_DEMAND_STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;

              return (
                <ScrollReveal key={step.title} delay={i * 0.08} className="h-full">
                  <div className="grid h-full grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] md:gap-x-3">
                    {isLeft ? (
                      <>
                        <div className="hidden h-full md:col-start-1 md:row-start-1 md:block">
                          <StepCard step={step} />
                        </div>
                        <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
                          <StepNode index={i} />
                        </div>
                        <div className="col-start-2 row-start-1 h-full md:col-start-3">
                          <div className="h-full md:hidden">
                            <StepCard step={step} />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="hidden md:col-start-1 md:block" aria-hidden="true" />
                        <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
                          <StepNode index={i} />
                        </div>
                        <div className="col-start-2 row-start-1 h-full md:col-start-3">
                          <StepCard step={step} />
                        </div>
                      </>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
