import { ChevronRight } from "lucide-react";
import { HERO_V2 } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";
import { OrchestrationFlow } from "./OrchestrationFlow";

export function HeroV2() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="landing"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <ScrollReveal animation="scale">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold tracking-widest text-primary uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-primary animate-orchestration-pulse"
              aria-hidden="true"
            />
            {HERO_V2.badge}
          </p>
        </ScrollReveal>

        <h1 className="font-heading text-4xl leading-tight font-bold text-secondary sm:text-5xl md:text-6xl lg:text-7xl">
          <ScrollReveal delay={0.1}>
            <span className="block">{HERO_V2.headline[0]}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <span className="block text-primary dark:text-accent">{HERO_V2.headline[1]}</span>
          </ScrollReveal>
        </h1>

        <ScrollReveal delay={0.35}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            {HERO_V2.subheadline}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.45}>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            {HERO_V2.proofPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span
                  className="h-1 w-1 rounded-full bg-green-500 dark:bg-green-400"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.55}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("pilot")}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white transition hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20"
            >
              {HERO_V2.primaryCta}
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("platform")}
              className="rounded-xl border-2 border-gray-200 px-8 py-4 text-base font-semibold text-secondary transition hover:border-primary hover:text-primary dark:border-gray-600 dark:hover:border-accent dark:hover:text-accent"
            >
              {HERO_V2.secondaryCta}
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.65}>
          <OrchestrationFlow />
        </ScrollReveal>
      </div>
    </section>
  );
}
