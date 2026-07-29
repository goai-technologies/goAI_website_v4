export const APP_ON_DEMAND_METRICS = [
  { value: "3–7 days", label: "Ticket to both stores" },
  { value: "Fixed price", label: "Per-request delivery" },
  { value: "0", label: "Additional hires / onboarding overhead" },
  { value: "100%", label: "Code ownership stays with the client" },
] as const;

export const APP_ON_DEMAND_PROBLEMS = [
  "Mobile requests pile up while priorities shift",
  "Existing development teams are stretched thin",
  "Hiring and onboarding take months, not days",
  "Contractors require coordination and handoffs",
  "Store releases can take weeks to complete",
] as const;

export const APP_ON_DEMAND_STEPS = [
  {
    step: "01",
    title: "Share",
    description: "Provide the Jira ticket and required repository access.",
  },
  {
    step: "02",
    title: "We Build",
    description: "Development, testing, and security review — managed end-to-end.",
    details: ["Development", "Testing", "Security review"],
  },
  {
    step: "03",
    title: "We Deploy",
    description: "Release submission to App Store and Google Play.",
    details: ["App Store", "Google Play", "Release submission"],
  },
  {
    step: "04",
    title: "Live",
    description: "Users receive the update.",
  },
] as const;

export const APP_ON_DEMAND_HERO_PIPELINE = [
  "Jira Ticket",
  "Build",
  "Test",
  "Security",
  "Deploy",
  "App Store / Google Play",
] as const;

export const APP_ON_DEMAND_OLD_WAY = [
  "Hiring and onboarding",
  "Contractor handoffs",
  "Long queues",
  "Growing backlog",
  "Slow releases",
] as const;

export const APP_ON_DEMAND_GOAI_WAY = [
  "Share ticket + code access",
  "Delivery chain managed end-to-end",
  "Testing and security included",
  "Store deployment included",
  "Scale without expanding internal headcount",
] as const;

export const APP_ON_DEMAND_FEATURES = [
  {
    title: "iOS Development",
    description: "Relevant iOS implementation and App Store delivery support.",
  },
  {
    title: "Android Development",
    description: "Relevant Android implementation and Play Store delivery support.",
  },
  {
    title: "Security Review",
    description: "Changes pass through security validation before release.",
  },
  {
    title: "Complete Testing",
    description: "Functional, regression, and device compatibility coverage.",
  },
  {
    title: "Store Submission",
    description: "App Store and Google Play submission support.",
  },
  {
    title: "Delivery Timeline",
    description: "Clear, defined delivery expectations from ticket to release.",
  },
] as const;

export const APP_ON_DEMAND_FAQ = [
  {
    question: "Do you support my tech stack?",
    answer:
      "We work with common mobile stacks and enterprise repositories. Share your ticket and codebase context during the request, and we'll confirm fit before delivery begins.",
  },
  {
    question: "Who owns the code after delivery?",
    answer:
      "You do. All work is delivered into your repository. goAI manages the delivery process — you retain full code ownership.",
  },
  {
    question: "What if I need revisions?",
    answer:
      "Revisions are handled through the agreed request scope. We'll align on acceptance criteria upfront so changes are clear and manageable.",
  },
  {
    question: "How do I submit a request?",
    answer:
      "Start with your Jira ticket and repository access. Our team reviews the request, confirms scope, and initiates the delivery chain.",
  },
  {
    question: "What about security and compliance?",
    answer:
      "Every delivery includes security review as part of the workflow. We apply enterprise-grade validation before store submission.",
  },
  {
    question: "Can this scale with increasing request volume?",
    answer:
      "Yes. App on Demand is designed to absorb mobile release work without requiring you to expand internal headcount for every new request.",
  },
] as const;
