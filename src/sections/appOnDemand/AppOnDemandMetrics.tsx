import { APP_ON_DEMAND_METRICS } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandMetrics() {
  return (
    <section className="border-y border-gray-100 bg-surface px-6 py-12 dark:border-gray-800">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {APP_ON_DEMAND_METRICS.map((metric, i) => (
          <ScrollReveal key={metric.label} delay={i * 0.06} animation="scale" className="h-full">
            <div className="flex h-full min-h-[8.5rem] flex-col items-center justify-center rounded-2xl border border-primary/10 bg-white p-6 text-center dark:border-primary/20 dark:bg-gray-800">
              <p className="font-heading text-2xl font-bold text-primary md:text-3xl">{metric.value}</p>
              <p className="mt-2 text-sm leading-snug text-gray-600 dark:text-gray-300">
                {metric.label}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
