/**
 * Palette for the immersive "We Are goAI" experience page.
 *
 * The original concept ran on a magenta/violet gradient. This remaps it onto the
 * goAI logo colours — brand blue (#365f9a) into light blue, with brand gold
 * (#f7d107) as the single high-energy accent.
 */
export const POD = {
  /** Page background — near-black navy rather than neutral black. */
  bg: "#060B14",
  /** Darkest brand anchor, used as the low end of every gradient. */
  deep: "#0A1526",
  /** Primary foreground text. */
  fg: "#D7E2EA",
  /** goAI brand blue. */
  blue: "#365F9A",
  /** Mid blue — the step between brand blue and sky. */
  blueMid: "#4E86C7",
  /** Light blue — the replacement for the old magenta highlight. */
  sky: "#7DC4F0",
  /** Pale blue, for the top of text gradients. */
  skyPale: "#C6DEF0",
  /** Muted slate blue, for the bottom of text gradients and hairlines. */
  slate: "#46618A",
  /** goAI brand gold — used sparingly, for accents only. */
  gold: "#F7D107",
} as const;

export const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/** Display-heading fill: pale blue at the top, slate at the bottom. */
export const headingGradient = {
  background: `linear-gradient(180deg, ${POD.slate} 0%, ${POD.skyPale} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
} as const;

/** Primary CTA fill — deep navy through brand blue into light blue. */
export const ctaGradient = `linear-gradient(123deg, ${POD.deep} 6%, ${POD.blue} 38%, ${POD.blueMid} 72%, ${POD.sky} 100%)`;

/** Placeholder fill behind imagery while it loads (or if it fails). */
export const panelGradient = `linear-gradient(135deg, ${POD.deep}, ${POD.blue})`;

export const CARD_RADIUS = "clamp(40px, 6vw, 60px)";

/** Hairline used for every card border and divider on the dark sections. */
export const HAIRLINE = "rgba(215, 226, 234, 0.13)";

/** Standard dark card fill. */
export const CARD_FILL = "rgba(54, 95, 154, 0.10)";

/** A slightly lifted panel, for alternating section rhythm. */
export const PANEL_BG = "#08111F";

/**
 * The source data tags each item with an accent name borrowed from the original
 * multi-hue site. Here they all resolve into the blue ramp, with gold reserved
 * for governance and outcome moments.
 */
export const ACCENTS: Record<string, string> = {
  cyan: POD.sky,
  blue: POD.blueMid,
  purple: "#9BB4E8",
  green: POD.gold,
  gold: POD.gold,
  red: POD.skyPale,
};

export function accentOf(name: string) {
  return ACCENTS[name] ?? POD.sky;
}
