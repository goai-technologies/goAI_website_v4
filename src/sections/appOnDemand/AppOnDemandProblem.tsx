import { APP_ON_DEMAND_PROBLEMS } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandProblem() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">The Problem</p>
          <h2 className="mt-4 max-w-3xl font-heading text-4xl font-bold text-secondary md:text-5xl">
            Your feature requests are stuck in limbo
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {APP_ON_DEMAND_PROBLEMS.map((item, i) => (
            <ScrollReveal key={item} delay={i * 0.06}>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <p className="text-gray-700 dark:text-gray-300">{item}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
