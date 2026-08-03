export const HERO_V2 = {
  badge: "Enterprise Human + AI Orchestration Platform",
  headline: ["Your teams are using AI.", "No one can prove it's working."],
  subheadline:
    "goAI is the operating layer that runs AI-native work with full human governance — so enterprise leaders can finally deliver faster, measure ROI, and stay in control.",
  proofPoints: [
    "4–5× faster delivery",
    "100% human sign-off on every release",
    "Production-proven at Fortune 500",
  ],
  primaryCta: "Start a Pilot Sprint",
  secondaryCta: "See How It Works",
} as const;

export const ORCHESTRATION_FLOW = [
  { id: "engineer", label: "USER", icon: "user" },
  { id: "apdm", label: "APDM", icon: "settings" },
  { id: "agents", label: "50+ Agents", icon: "bot" },
  { id: "graph", label: "Execution Graph", icon: "network" },
  { id: "report", label: "AI Value Report", icon: "chart" },
] as const;

export const AUDIENCE_PERSONAS = [
  {
    role: "Engineering VP · GCC Head",
    pain: "We're running AI on everything. I can't tell the parent org what it's actually produced.",
    detail:
      "Your teams are faster — you sense it. But velocity without a measurement framework is just intuition. The CFO wants a number.",
  },
  {
    role: "CTO · Enterprise Architect",
    pain: "We've got 12 AI tools, 40 engineers, and zero governance on what AI actually ships.",
    detail:
      "Copilot, Cursor, Devin — each team is using whatever they prefer. There's no unified view of what's AI-generated, what's human-reviewed, or what's at risk.",
  },
  {
    role: "AI Transformation Lead",
    pain: "We finished the AI pilots. Now leadership wants enterprise rollout with accountability. We have no playbook.",
    detail:
      "Pilots show promise. But scaling AI across teams — with audit trails, compliance, and cost attribution — requires an operating model nobody has built yet.",
  },
] as const;

export const APDM_PILLS = [
  {
    key: "WHO",
    title: "Task Assignment",
    values: "Human · Agent · Hybrid",
    accent: "cyan",
  },
  {
    key: "HOW",
    title: "Execution Mode",
    values: "Auto · Approve · Assist",
    accent: "blue",
  },
  {
    key: "WHEN",
    title: "Sequencing",
    values: "Parallel · Sequential",
    accent: "purple",
  },
  {
    key: "AUDIT",
    title: "Full Traceability",
    values: "Trace · Named Approvers",
    accent: "green",
  },
] as const;

export const PRPILOT_DASHBOARD = {
  title: "PRPilot · Live Dashboard",
  greeting: "Good afternoon — 27 active runs",
  kpis: [
    { label: "Agents live", value: "33" },
    { label: "Avg cost/task", value: "$0.85" },
    { label: "Human reviews", value: "4" },
  ],
  runs: [
    { id: "feat-b8a5 · Feature Medium", status: "live", confidence: "conf 92%" },
    { id: "sec-9f2c · Security Audit", status: "live", confidence: "conf 88%" },
    { id: "bug-3a7d · Bug Fix · merged ✓", status: "done", confidence: "done" },
  ],
  disclaimer:
    "Illustrative dashboard — real data from your Jira backlog and GitHub repos",
} as const;

export const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    icon: "target",
    title: "Configure the Blueprint",
    body:
      "APDM analyzes each task and decides: should this be run autonomously by agents, with human approval gates, or in assist mode? No code required — connects to Jira in days.",
    tag: "APDM · WHO HOW WHEN",
    accent: "cyan",
  },
  {
    num: "02",
    icon: "bot",
    title: "Agents Execute in Parallel",
    body:
      "50+ specialized agents run across planning, implementation, testing, and security simultaneously. Model-agnostic — works with whatever LLMs you're already using. Budget-controlled per task.",
    tag: "PRPilot · Execution Engine",
    accent: "blue",
  },
  {
    num: "03",
    icon: "shield",
    title: "Human Gates & Sign-off",
    body:
      "Nothing ships without a named human approving it. Every output is staged in the Approval Center. Confidence scores flag what needs attention. Governance without bureaucracy.",
    tag: "AUDIT · Named Approvers",
    accent: "purple",
  },
  {
    num: "04",
    icon: "chart",
    title: "Measure & Report ROI",
    body:
      "Every task generates structured execution records — effort saved, time compressed, cost per delivery, agent vs. human contribution. The AI value report that your CFO is asking for, produced automatically.",
    tag: "Execution Graph · AI Value Report",
    accent: "green",
  },
] as const;

export const STACK_NOTE = {
  label: "Works with your existing stack",
  body:
    "goAI sits above your tools — not inside them. Copilot, Cursor, Devin, GitHub, Jira, Slack — they become components of a governed delivery system. You don't replace anything. You finally gain visibility and control over all of it.",
} as const;

export const ENTERPRISE_FEATURES = [
  {
    icon: "search",
    title: "Full Audit Trail",
    body:
      "Every decision logged — which agent ran, which human approved, at what confidence, at what cost. Named approvers on every release. Compliance-ready on day one.",
  },
  {
    icon: "dollar",
    title: "Cost Attribution Per Task",
    body:
      "Every AI task carries a cost tag — per workflow, per team, per project. No surprise cloud bills. Budget thresholds enforced before agents are dispatched.",
  },
  {
    icon: "building",
    title: "Model-Agnostic Architecture",
    body:
      "Use GPT-4, Claude, Gemini, or your own fine-tuned models — goAI orchestrates above the model layer. Switch providers without rebuilding workflows.",
  },
  {
    icon: "zap",
    title: "Days to Deploy, Not Months",
    body:
      "Connects to your Jira backlog and GitHub repos natively. Your first automated workflow can run within the first week. No rip-and-replace of your current stack.",
  },
  {
    icon: "brain",
    title: "Execution Graph — Your Data, Your Moat",
    body:
      "Every project builds a structured knowledge base of how your teams work best. Routing improves. Benchmarks compound. The system gets smarter with every sprint — not just faster.",
  },
  {
    icon: "lock",
    title: "Governance Policies",
    body:
      "Set confidence thresholds, approval requirements, and scope limits per workflow. High-risk tasks always route to human review. Policy-driven, not prompt-driven.",
  },
] as const;

export const INTEGRATIONS = [
  "GitHub Enterprise",
  "Jira Cloud",
  "Confluence",
  "Okta",
  "Slack",
  "SonarQube",
  "ServiceNow",
  "Copilot",
  "Cursor",
  "OpenAI",
  "Claude",
  "Gemini",
] as const;

export const VALUE_OUTCOMES = [
  {
    icon: "zap",
    value: "4–5×",
    title: "Faster Sprint Delivery",
    description:
      "Agents execute the middle of your SDLC — planning, coding, testing, security — in parallel. Human effort shifts to the parts that matter: architecture and approval.",
    accent: "cyan",
  },
  {
    icon: "shield",
    value: "100%",
    title: "Human Sign-off on Every Release",
    description:
      "No AI output reaches production without a named engineer approving it. Your compliance team stays happy. Your audit trail is automatic. Accountability never disappears.",
    accent: "green",
  },
  {
    icon: "chart",
    value: "1 report",
    title: "The AI Value Report, Produced",
    description:
      "For the first time, you walk into the CFO meeting with actual numbers — which features AI accelerated, how much capacity was created, and what ROI the investment delivered.",
    accent: "gold",
  },
  {
    icon: "bot",
    value: ">50%",
    title: "Tickets Handled Autonomously",
    description:
      "Bug fixes, small features, dependency upgrades, and security audits run end-to-end without human intervention. Engineers focus on complexity that requires human judgment.",
    accent: "purple",
  },
  {
    icon: "test",
    value: "85%",
    title: "Code Coverage Guaranteed",
    description:
      "Test generation is embedded in every workflow. Coverage thresholds are enforced before any PR is raised. Quality is a system property, not a human afterthought.",
    accent: "blue",
  },
  {
    icon: "lock",
    value: "Zero",
    title: "Critical CVEs to Production",
    description:
      "Security scanning runs at agent-speed, not human-speed. Every output is checked before it reaches a review queue. Critical vulnerabilities are caught before a human ever sees the code.",
    accent: "red",
  },
] as const;

export const VALUE_BEFORE = [
  "Engineers write code, review AI suggestions manually, commit anyway",
  "AI-generated code enters production with no audit trail",
  "No visibility into which tasks AI actually accelerated",
  "Governance team asks questions engineering can't answer",
  "CFO asks for ROI. You show license spend and hope for the best.",
] as const;

export const VALUE_AFTER = [
  "Every task routed to the right executor — human, agent, or both",
  "Every AI output reviewed and approved before it ships",
  "Execution records show exactly what AI contributed, per sprint",
  "Governance team has a full, named audit trail on demand",
  "CFO meeting: a structured AI Value Report with real numbers",
] as const;

export const PROOF_METRICS = [
  { value: "4–5×", label: "Sprint Compression" },
  { value: "85%", label: "Code Coverage Guaranteed" },
  { value: "Zero", label: "Critical CVEs to Production" },
  { value: "100%", label: "Human Sign-off on Every Release" },
] as const;

export const FEATURED_TESTIMONIAL = {
  quote:
    "We were struggling with manual workflows across multiple internal and vendor teams. goAI delivered a high-quality enterprise solution — mobile apps, a web portal, and cloud APIs — in a remarkably short time. The platform streamlined our end-to-end operations, providing real-time visibility and control while enabling us to accurately process millions of dollars in transactions with confidence.",
  attribution: "Director, Vegetation Management",
  company: "Top 10 US Utility",
  badge: "Fortune 500 Energy Company",
} as const;

export const PILOT_STEPS = [
  {
    title: "Connect to your backlog",
    body: "We integrate with your Jira and GitHub in the first two days. No infrastructure changes required.",
  },
  {
    title: "Configure APDM for your workflows",
    body: "Together we define routing rules, approval gates, and governance policies for your team's specific risk profile.",
  },
  {
    title: "Run a full sprint with agents",
    body: "Your team works normally. Agents run in parallel. Every output goes through your approval gates — nothing ships without human sign-off.",
  },
  {
    title: "Receive your AI Value Report",
    body: "Sprint compression, autonomous task rate, cost per delivery, governance summary. A real report — with your data — that you can present to leadership.",
  },
] as const;

export const PILOT_ROLES = [
  "CTO / CIO",
  "VP Engineering / Engineering Director",
  "GCC Head",
  "AI Transformation Lead",
  "Enterprise Architect",
  "Other",
] as const;

export const PILOT_TEAM_SIZES = [
  "10–50 engineers",
  "50–200 engineers",
  "200–1,000 engineers",
  "1,000+ engineers",
] as const;
