import { AUDIENCE_PERSONAS } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AudienceV2() {
  return (
    <section id="audience" className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            Who This Is For
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Every enterprise leader is being
            <br className="hidden sm:block" />
            asked the same impossible question
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            You&apos;re accountable for AI productivity. But the tools to prove it don&apos;t
            exist yet.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_PERSONAS.map((persona, i) => (
            <ScrollReveal key={persona.role} delay={i * 0.08} animation="scale">
              <article
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-accent/40"
              >
                <div
                  className="absolute top-0 right-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold tracking-widest text-primary uppercase dark:text-accent">
                  {persona.role}
                </p>
                <p className="mt-4 text-base font-semibold leading-snug text-secondary dark:text-gray-100">
                  &ldquo;{persona.pain}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {persona.detail}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
