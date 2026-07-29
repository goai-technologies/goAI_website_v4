export const APP_ON_DEMAND_PATH = "/app-on-demand";
export const APP_ON_DEMAND_ID = "app-on-demand";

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
