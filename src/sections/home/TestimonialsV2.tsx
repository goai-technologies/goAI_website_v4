import { Quote } from "lucide-react";
import { FEATURED_TESTIMONIAL, PROOF_METRICS } from "../../data/homepageV2";
import { ScrollReveal } from "../../components/ScrollReveal";

export function TestimonialsV2() {
  return (
    <section id="testimonials" className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            In Production
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-secondary md:text-5xl">
            Real enterprise delivery.
            <br />
            Real results.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Not a demo environment. Not a research prototype. goAI is running in production at
            enterprise clients today.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid gap-1 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="relative bg-white px-6 py-9 text-center dark:bg-gray-800"
              >
                <div
                  className="absolute top-0 right-1/4 left-1/4 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
                  aria-hidden="true"
                />
                <p className="brand-gradient-text font-heading text-3xl font-bold md:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <blockquote
            className="relative mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white p-10 md:p-12 dark:border-gray-700 dark:bg-gray-800"
          >
            <Quote
              className="absolute top-6 left-8 text-primary/15 dark:text-accent/15"
              size={80}
              aria-hidden="true"
            />
            <p className="relative z-10 text-lg leading-relaxed text-gray-700 md:text-xl dark:text-gray-200">
              &ldquo;{FEATURED_TESTIMONIAL.quote}&rdquo;
            </p>
            <footer className="relative z-10 mt-8 border-t border-gray-100 pt-6 dark:border-gray-700">
              <cite className="not-italic">
                <p className="font-heading font-bold text-secondary dark:text-gray-100">
                  {FEATURED_TESTIMONIAL.attribution}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {FEATURED_TESTIMONIAL.company}
                </p>
                <span
                  className="mt-3 inline-block rounded-md border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-primary uppercase dark:text-accent"
                >
                  {FEATURED_TESTIMONIAL.badge}
                </span>
              </cite>
            </footer>
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  );
}
