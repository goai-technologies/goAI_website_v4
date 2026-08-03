import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { homeSectionHref } from "../../lib/navigation";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandCTA() {
  return (
    <section className="section-padding bg-gray-900 text-white dark:bg-gray-950">
      <div className="mx-auto max-w-4xl text-center">
        <ScrollReveal animation="scale">
          <h2 className="font-heading text-4xl font-bold md:text-5xl">Why wait? Ship.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Bring the request. Bring the code. goAI helps take it from backlog to release.
          </p>
          <Link
            to={homeSectionHref("pilot")}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white transition hover:bg-primary/90"
          >
            Start a Request
            <ChevronRight size={18} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
