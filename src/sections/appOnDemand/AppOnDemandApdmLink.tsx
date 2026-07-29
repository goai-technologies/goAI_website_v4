import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandApdmLink() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal animation="scale">
          <div className="rounded-3xl border border-primary/15 bg-white p-8 text-center dark:border-primary/25 dark:bg-gray-800 md:p-10">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Powered by the goAI delivery model
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-secondary md:text-4xl">
              Human + AI orchestration for mobile delivery
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
              App on Demand applies goAI&apos;s Human + AI delivery model to mobile release work —
              combining automation, engineering expertise, review, testing, governance, and
              deployment.
            </p>
            <Link
              to="/#apdm"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary/80"
            >
              Explore APDM
              <ChevronRight size={16} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
