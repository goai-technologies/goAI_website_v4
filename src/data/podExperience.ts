import { PROJECTS } from "./content";

export type SceneKind =
  | "graph"
  | "pipeline"
  | "dashboard"
  | "report"
  | "terminal"
  | "layers";

/** Shown inline in the navbar on desktop. */
export const POD_NAV_PRIMARY = [
  { id: "model", label: "Model" },
  { id: "platform", label: "Platform" },
  { id: "how-it-works", label: "How It Works" },
  { id: "work", label: "Work" },
] as const;

/** Everything else, behind the "Explore" dropdown on desktop. */
export const POD_NAV_EXPLORE = [
  { id: "audience", label: "Who It's For" },
  { id: "problem", label: "The Problem" },
  { id: "apdm-industries", label: "Across Domains" },
  { id: "enterprise", label: "Enterprise-Ready" },
  { id: "value", label: "The Value" },
  { id: "capabilities", label: "Capabilities" },
  { id: "testimonials", label: "In Production" },
  { id: "clients", label: "Clients" },
  { id: "blogs", label: "Blogs" },
  { id: "founders", label: "Leadership" },
  { id: "origin", label: "Origin Story" },
] as const;

/** Every section on the page, in document order — drives scroll-spy. */
export const POD_SECTION_IDS = [
  "audience",
  "problem",
  "model",
  "platform",
  "how-it-works",
  "apdm-industries",
  "enterprise",
  "value",
  "capabilities",
  "work",
  "testimonials",
  "clients",
  "blogs",
  "pilot",
  "founders",
  "origin",
  "contact",
] as const;

export const POD_HERO = {
  headline: "we are goai",
  /** Mirrors APDM_CHARACTERISTICS in content.ts — pods, context, velocity. */
  standfirst:
    "small ai-augmented pods, shipping enterprise software at 3–5× the velocity of traditional teams",
  cta: "Start a Pilot",
} as const;

export const POD_MODEL_STORY =
  "For three decades, enterprises outsourced software through the Global Delivery Model. It worked, until AI changed everything. Person-centric AI gives you 10 percent. Team-centric AI gives you 10x. The AI Pod Delivery Model replaces large offshore teams with small, AI-augmented pods that carry deep organizational context and ship stronger outcomes.";

export const POD_MODEL_PILLARS = [
  { label: "AI Pods", note: "Shared organizational context" },
  { label: "Human Oversight", note: "Named approver on every release" },
  { label: "Shared Intelligence", note: "MCP into repos, data, knowledge" },
  { label: "Compounding Velocity", note: "First deliverable in days" },
] as const;

export interface PodCapability {
  n: string;
  name: string;
  description: string;
  tags: readonly string[];
}

export const POD_CAPABILITIES: readonly PodCapability[] = [
  {
    n: "01",
    name: "Application Engineering",
    description:
      "End-to-end product development run by AI-augmented pods. Modern architectures, cloud-native stacks and API-first design — from React frontends to distributed backend services, with agentic code generation and AI-driven testing in the loop.",
    tags: ["React", "Node.js", "Microservices", "AI Testing"],
  },
  {
    n: "02",
    name: "Legacy Modernization",
    description:
      "Re-architecture of monolithic enterprise systems into scalable platforms. MySQL to distributed stores, mainframe decomposition, and incremental strategies that keep production running while it transforms underneath.",
    tags: ["HBase", "API Gateway", "Event-Driven", "AI Migration"],
  },
  {
    n: "03",
    name: "Retrieval & Knowledge Systems",
    description:
      "Production-grade RAG that connects LLMs to your enterprise data. Document intelligence, conversational interfaces and knowledge graphs — grounded in your data, not hallucinations, and shipped from proof-of-concept to production in weeks.",
    tags: ["LLMs", "Vector DB", "RAG", "MCP"],
  },
  {
    n: "04",
    name: "Applied AI & Orchestration",
    description:
      "Model-agnostic agent orchestration, multi-model pipelines and enterprise LLM deployment — built for the governance, cost attribution and audit trail that real organizations require before anything reaches production.",
    tags: ["Agent Orchestration", "Governance", "Cost Attribution", "Audit Trail"],
  },
];

export interface PodProject {
  n: string;
  kind: string;
  name: string;
  challenge: string;
  outcome: string;
  /**
   * [short, medium, tall] — the artifact panels crop to fill (slice), so the
   * short slot only ever gets a scene built from repeating rows.
   */
  scenes: readonly [SceneKind, SceneKind, SceneKind];
}

/** Pull the source of truth from content.ts so copy stays in one place. */
function project(name: string) {
  const match = PROJECTS.find((p) => p.name === name);
  if (!match) throw new Error(`Unknown project: ${name}`);
  return match;
}

const legacy = project("Legacy Modernization");
const rag = project("Enterprise RAG & AI Pipelines");
const mcp = project("MCP Enterprise Integration");

export const POD_PROJECTS: readonly PodProject[] = [
  {
    n: "01",
    kind: legacy.industry,
    name: "Monolith to Distributed Platform",
    challenge: legacy.challenge,
    outcome: legacy.outcome,
    scenes: ["terminal", "layers", "graph"],
  },
  {
    n: "02",
    kind: rag.industry,
    name: "Enterprise Retrieval Layer",
    challenge: rag.challenge,
    outcome: rag.outcome,
    scenes: ["terminal", "dashboard", "pipeline"],
  },
  {
    n: "03",
    kind: mcp.industry,
    name: "Shared Context Platform",
    challenge: mcp.challenge,
    outcome: mcp.outcome,
    scenes: ["pipeline", "report", "graph"],
  },
];

export const POD_PROOF_TILES = [
  { value: "3–5×", label: "Faster delivery" },
  { value: "100%", label: "Human sign-off" },
  { value: "250+", label: "AI agents" },
  { value: "50K+", label: "Automation hours saved" },
  { value: "6+", label: "Enterprise engagements" },
  { value: "4", label: "Countries served" },
  { value: "85%", label: "Code coverage enforced" },
  { value: "Zero", label: "Critical CVEs to production" },
] as const;

export const POD_CONTACT = {
  heading: "Start a pod",
  body: "Tell us what you're trying to ship. We'll scope a pod and show you the delivery math.",
  cta: "Talk to us",
} as const;
