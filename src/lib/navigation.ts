export const APP_ON_DEMAND_PATH = "/app-on-demand";
export const APP_ON_DEMAND_ID = "app-on-demand";

export const POD_EXPERIENCE_PATH = "/experience";

export function homeSectionHref(sectionId: string) {
  return `/#${sectionId}`;
}

export const HOME_META = {
  title: "goAI — The Future of Software Delivery",
  description:
    "goAI — AI-native software delivery through the AI Pod Delivery Model (APDM). Human + AI collaboration for enterprise outcomes.",
} as const;

export const APP_ON_DEMAND_META = {
  title: "goAI App on Demand | Mobile Release Delivery",
  description:
    "Ship iOS and Android feature requests through goAI's Human + AI delivery model.",
} as const;

export const POD_EXPERIENCE_META = {
  title: "We Are goAI | The AI Pod Delivery Model",
  description:
    "Small AI-augmented pods, shipping enterprise software at 3–5× the velocity of traditional teams.",
} as const;
