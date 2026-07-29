import { APP_ON_DEMAND_FEATURES } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandFeatures() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            What&apos;s Included
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Everything needed to ship
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APP_ON_DEMAND_FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.06} animation="scale">
              <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <h3 className="font-heading text-lg font-bold text-secondary">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
