import { Check, X } from "lucide-react";
import { APP_ON_DEMAND_GOAI_WAY, APP_ON_DEMAND_OLD_WAY } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandComparison() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="text-center font-heading text-4xl font-bold text-secondary md:text-5xl">
            The old way vs. the goAI way
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ScrollReveal animation="slide">
            <div className="h-full rounded-3xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
              <h3 className="font-heading text-xl font-bold text-secondary">The Old Way</h3>
              <ul className="mt-6 space-y-4">
                {APP_ON_DEMAND_OLD_WAY.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                    <X className="mt-0.5 shrink-0 text-red-400" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1} animation="slide">
            <div className="h-full rounded-3xl border-2 border-primary/25 bg-white p-8 shadow-sm dark:border-accent/30 dark:bg-gray-800">
              <h3 className="font-heading text-xl font-bold text-primary">The goAI Way</h3>
              <ul className="mt-6 space-y-4">
                {APP_ON_DEMAND_GOAI_WAY.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <Check className="mt-0.5 shrink-0 text-primary" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
