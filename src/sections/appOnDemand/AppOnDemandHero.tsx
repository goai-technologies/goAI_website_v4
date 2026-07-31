import { motion } from "framer-motion";
import { ChevronRight, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_ON_DEMAND_HERO_PIPELINE } from "../../data/appOnDemand";
import { homeSectionHref } from "../../lib/navigation";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandHero() {
  return (
    <section className="relative px-6 pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-x-12">
        <div className="min-w-0">
          <ScrollReveal>
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              App on Demand
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-secondary md:text-5xl lg:text-6xl">
              Ship iOS &amp; Android updates in days, not quarters.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              You have a feature request and the code. goAI helps build, test, secure, and deliver
              the update to iOS and Android stores through a streamlined delivery model.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={homeSectionHref("pilot")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                Start a Request
                <ChevronRight size={16} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-primary/20 px-6 py-3.5 text-sm font-semibold text-primary transition hover:border-primary/40 dark:border-primary/35"
              >
                See How It Works
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1} animation="scale" className="min-w-0 self-start">
          <div className="rounded-3xl border border-primary/15 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-primary/25 dark:bg-gray-800/80 md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Smartphone size={20} />
              </div>
              <p className="font-heading text-sm font-bold text-secondary">Mobile Release Pipeline</p>
            </div>
            <div className="flex flex-col gap-2">
              {APP_ON_DEMAND_HERO_PIPELINE.map((stage, i) => (
                <div key={stage} className="flex items-center gap-3">
                  <motion.div
                    className="flex-1 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5 dark:border-primary/30 dark:bg-primary/10"
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i }}
                  >
                    <span className="font-heading text-xs font-bold tracking-wide text-primary md:text-sm">
                      {stage}
                    </span>
                  </motion.div>
                  {i < APP_ON_DEMAND_HERO_PIPELINE.length - 1 && (
                    <motion.span
                      className="shrink-0 text-accent"
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.12 }}
                      aria-hidden="true"
                    >
                      ↓
                    </motion.span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
