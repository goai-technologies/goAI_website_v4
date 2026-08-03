import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { APP_ON_DEMAND_FAQ } from "../../data/appOnDemand";
import { ScrollReveal } from "../../components/ScrollReveal";

export function AppOnDemandFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openItemRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (openIndex === null) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (openItemRef.current?.contains(target)) return;
      setOpenIndex(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openIndex]);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            FAQ
          </p>
          <h2 className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl">
            Common questions
          </h2>
        </ScrollReveal>
        <div className="mt-10 space-y-3">
          {APP_ON_DEMAND_FAQ.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <ScrollReveal key={item.question} delay={i * 0.04}>
                <div
                  ref={(node) => {
                    if (isOpen) openItemRef.current = node;
                  }}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-800"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:ring-2 focus:ring-primary/30 focus:outline-none"
                  >
                    <span className="font-heading text-sm font-bold text-secondary md:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600 dark:border-gray-700 dark:text-gray-300">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
