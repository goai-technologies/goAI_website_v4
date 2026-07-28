import {
  Clock,
  Layers,
  MessageSquare,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { PROBLEM_TOPICS } from "../data/content";
import { VerticalRevealPanel } from "../components/interaction/VerticalRevealPanel";
import { ScrollReveal } from "../components/ScrollReveal";
import { useCardReveal } from "../hooks/useCardReveal";

const iconMap = {
  users: Users,
  clock: Clock,
  settings: Settings,
  layers: Layers,
  "trending-up": TrendingUp,
  "message-square": MessageSquare,
} as const;

export function TheProblem() {
  const {
    expanded,
    reducedMotion,
    handleMouseEnter,
    handleMouseLeave,
    handleClick,
    handleKeyDown,
    handleFocus,
    handleBlur,
  } = useCardReveal();

  return (
    <section id="problem" className="section-padding bg-gray-900 text-white dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold tracking-widest text-accent uppercase">
            The Problem
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
            Industry challenges holding delivery back
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">
            Most companies are asking: &ldquo;Can AI replace developers?&rdquo;
            <br />
            <span className="font-semibold text-white">
              goAI asks: &ldquo;How can AI make teams extraordinary?&rdquo;
            </span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEM_TOPICS.map((topic, i) => {
              const Icon = iconMap[topic.icon];
              const isOpen = expanded === i;

              return (
                <div
                  key={topic.title}
                  className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-accent/40 bg-primary/25 shadow-lg shadow-primary/10"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                  onMouseEnter={() => handleMouseEnter(i)}
                  onMouseLeave={() => handleMouseLeave(i)}
                >
                  <button
                    type="button"
                    id={`challenge-trigger-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`challenge-panel-${i}`}
                    onClick={() => handleClick(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    onFocus={() => handleFocus(i)}
                    onBlur={(e) => handleBlur(i, e)}
                    className="flex w-full flex-col items-start p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
                  >
                    <span
                      className={`mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isOpen
                          ? "bg-accent/20 text-accent"
                          : "bg-primary/30 text-accent/80"
                      }`}
                    >
                      <Icon size={24} />
                    </span>

                    <div id={`challenge-panel-${i}`} className="w-full">
                      <VerticalRevealPanel
                        isOpen={isOpen}
                        reducedMotion={reducedMotion}
                        heading={topic.title}
                        description={topic.description}
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
