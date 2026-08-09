import { PodCta } from "../../components/pod/PodButtons";
import { PodCore } from "../../components/pod/PodCore";
import { FadeIn, Magnet } from "../../components/pod/PodMotion";
import { POD_HERO } from "../../data/podExperience";
import { POD, headingGradient } from "../../lib/podTheme";

export function PodHero() {
  return (
    <section
      className="pod-hero relative flex flex-col"
      style={{ overflowX: "clip", background: POD.bg }}
    >
      <div className="w-full overflow-hidden pt-20 md:pt-24">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="w-full text-center font-black uppercase"
            style={{
              ...headingGradient,
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 16vw, 17vw)",
              lineHeight: 1,
              letterSpacing: "-0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {POD_HERO.headline}
          </h1>
        </FadeIn>
      </div>

      <FadeIn
        delay={0.6}
        y={30}
        className="pointer-events-none absolute z-10"
        // Centred with auto margins, not translateX — Framer Motion owns `transform` here.
        style={{
          left: 0,
          right: 0,
          marginInline: "auto",
          top: "42%",
          width: "min(64vw, 420px)",
        }}
      >
        {/* Purely decorative — never intercept clicks meant for the CTA beneath it. */}
        <Magnet padding={150} strength={3}>
          <PodCore />
        </Magnet>
      </FadeIn>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="font-light uppercase"
            style={{
              color: POD.fg,
              fontSize: "clamp(0.7rem, 1.4vw, 1.4rem)",
              letterSpacing: "0.03em",
              lineHeight: 1.4,
              maxWidth: "min(58vw, 300px)",
            }}
          >
            {POD_HERO.standfirst}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <PodCta label={POD_HERO.cta} href="#pilot" />
        </FadeIn>
      </div>
    </section>
  );
}
