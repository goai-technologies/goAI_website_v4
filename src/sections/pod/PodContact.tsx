import { PodCta } from "../../components/pod/PodButtons";
import { FadeIn } from "../../components/pod/PodMotion";
import { BRAND } from "../../data/content";
import { POD_CONTACT } from "../../data/podExperience";
import { POD, headingGradient } from "../../lib/podTheme";

const LINKS = [
  { label: "Email", href: `mailto:${BRAND.email}`, value: BRAND.email },
  { label: "Enterprise", href: `mailto:${BRAND.enterpriseEmail}`, value: BRAND.enterpriseEmail },
  { label: "LinkedIn", href: BRAND.linkedin, value: "goai-solutions" },
  { label: "X", href: BRAND.twitter, value: "@goAISolutions" },
];

export function PodContact() {
  return (
    <section
      id="contact"
      className="flex flex-col items-center gap-10 px-5 pt-24 pb-14 sm:px-8 md:px-10"
      style={{ background: POD.bg }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-center font-black uppercase"
          style={{
            ...headingGradient,
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem, 10vw, 130px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          {POD_CONTACT.heading}
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="text-center font-light uppercase"
          style={{
            color: POD.fg,
            opacity: 0.65,
            letterSpacing: "0.06em",
            maxWidth: 520,
            fontSize: "clamp(0.8rem, 1.4vw, 1.05rem)",
          }}
        >
          {POD_CONTACT.body}
        </p>
      </FadeIn>

      <FadeIn delay={0.3} y={20}>
        <PodCta label={POD_CONTACT.cta} href="#pilot" />
      </FadeIn>

      <div className="grid w-full max-w-6xl grid-cols-2 gap-6 pt-6 sm:grid-cols-4">
        {LINKS.map((link, i) => (
          <FadeIn key={link.label} delay={0.05 * i} y={16}>
            <a
              href={link.href}
              className="flex flex-col gap-1 transition-opacity duration-200 hover:opacity-70"
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
            >
              <span
                className="font-light uppercase"
                style={{
                  color: POD.sky,
                  letterSpacing: "0.2em",
                  fontSize: "clamp(0.55rem, 0.85vw, 0.7rem)",
                }}
              >
                {link.label}
              </span>
              <span
                className="break-all font-medium"
                style={{ color: POD.fg, fontSize: "clamp(0.75rem, 1.1vw, 0.95rem)" }}
              >
                {link.value}
              </span>
            </a>
          </FadeIn>
        ))}
      </div>

      <div
        className="mt-6 flex w-full max-w-6xl flex-wrap justify-between gap-4 pt-6"
        style={{ borderTop: "1px solid rgba(215, 226, 234, 0.15)" }}
      >
        <span
          className="text-xs font-light uppercase"
          style={{ color: POD.fg, opacity: 0.5, letterSpacing: "0.2em" }}
        >
          goAI Solutions · {BRAND.locations.join(" · ")}
        </span>
        <span
          className="text-xs font-light uppercase"
          style={{ color: POD.fg, opacity: 0.5, letterSpacing: "0.2em" }}
        >
          {BRAND.tagline}
        </span>
      </div>
    </section>
  );
}
