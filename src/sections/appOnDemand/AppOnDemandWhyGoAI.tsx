import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandWhyGoAI() {
  const points = [
    "goAI owns the delivery process from ticket to store",
    "Human + AI collaboration accelerates execution without sacrificing quality",
    "Mobile engineering experience across iOS and Android",
    "Enterprise security mindset built into every release",
    "All work delivered into your repository",
    "You retain full code ownership",
  ];

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Why goAI</p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Real engineers. Real code. Shipped.
          </h2>
          <p className="mt-6 max-w-3xl text-lg text-gray-600 dark:text-gray-300">
            App on Demand connects mobile release work to goAI&apos;s broader Human + AI delivery
            philosophy — combining engineering expertise, automation, review, and governed
            execution.
          </p>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
          {points.map((point, i) => (
            <ScrollReveal key={point} delay={i * 0.05} className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-5 dark:border-primary/20 dark:bg-primary/10">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <p className="text-gray-700 dark:text-gray-300">{point}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
