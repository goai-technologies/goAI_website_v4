export interface DomainWorkflow {
  workflowId: string;
  steps: string[];
}

export interface PatternData {
  id: string;
  label: string;
  domains: {
    softwareDelivery: DomainWorkflow;
    hr: DomainWorkflow;
    finance: DomainWorkflow;
    itOperations: DomainWorkflow;
  };
}

export const DOMAIN_LABELS = {
  softwareDelivery: "Software Delivery",
  hr: "HR",
  finance: "Finance",
  itOperations: "IT Operations",
} as const;

export type DomainKey = keyof typeof DOMAIN_LABELS;

export const INDUSTRY_PATTERNS: PatternData[] = [
  {
    id: "standard_work",
    label: "Standard Work",
    domains: {
      softwareDelivery: {
        workflowId: "feature_m",
        steps: [
          "PRD",
          "Navigation",
          "Impact",
          "Architecture",
          "Plan",
          "Implement",
          "Acceptance Criteria",
          "QA",
          "Security",
          "Tests",
          "PR",
        ],
      },
      hr: {
        workflowId: "job_requisition",
        steps: ["JD Draft", "Compensation Analysis", "HRBP Review", "Approval Chain", "Job Post"],
      },
      finance: {
        workflowId: "budget_request",
        steps: ["Model", "Scenario Analysis", "Controller Review", "Approval Chain", "Commit"],
      },
      itOperations: {
        workflowId: "change_request",
        steps: ["Impact Plan", "Risk Assessment", "CAB Review", "Scheduled Implementation", "Verify"],
      },
    },
  },
  {
    id: "complex_work",
    label: "Complex Work",
    domains: {
      softwareDelivery: {
        workflowId: "feature_l",
        steps: ["Deep Plan", "Phased Implementation", "Multi-Commit PR Pack"],
      },
      hr: {
        workflowId: "workforce_planning",
        steps: [
          "Headcount Model",
          "Org Design",
          "Finance Alignment",
          "Executive Approval",
          "Communications",
        ],
      },
      finance: {
        workflowId: "financial_close",
        steps: ["Data Aggregation", "Reconciliation", "Multi-Level Review", "CFO Sign-Off", "Publish"],
      },
      itOperations: {
        workflowId: "major_upgrade",
        steps: ["Impact Analysis", "Staged Rollout Plan", "Phased Deploy", "Monitoring", "Confirm"],
      },
    },
  },
  {
    id: "risk_audit",
    label: "Risk Audit",
    domains: {
      softwareDelivery: {
        workflowId: "security_audit",
        steps: ["Threat Model", "Findings", "Optional Patches", "Report / PR"],
      },
      hr: {
        workflowId: "hr_compliance_audit",
        steps: ["Policy Gap Scan", "Findings", "Remediation Plan", "Attestation"],
      },
      finance: {
        workflowId: "sox_audit_prep",
        steps: ["Control Testing", "Evidence Gathering", "Findings", "Auditor Sign-Off"],
      },
      itOperations: {
        workflowId: "vulnerability_scan",
        steps: ["Scan", "Severity Triage", "Patch PRs", "Verify", "Report"],
      },
    },
  },
  {
    id: "quality_review",
    label: "Quality Review",
    domains: {
      softwareDelivery: {
        workflowId: "code_review",
        steps: ["Diff Analysis", "Findings", "VCS Comments", "No Push"],
      },
      hr: {
        workflowId: "document_review",
        steps: ["Content Review", "Legal Check", "Redlines", "No Publish"],
      },
      finance: {
        workflowId: "financial_review",
        steps: ["Variance Analysis", "Commentary", "Reviewer Notes", "No Posting"],
      },
      itOperations: {
        workflowId: "change_review",
        steps: ["Risk Assessment", "Checklist", "CAB Decision", "No Deploy"],
      },
    },
  },
  {
    id: "incident_response",
    label: "Incident Response",
    domains: {
      softwareDelivery: {
        workflowId: "incident_triage",
        steps: ["Alert", "Hypothesis", "Candidate Fix", "PR", "Runbook Notes"],
      },
      hr: {
        workflowId: "employee_relations",
        steps: ["Case Intake", "Investigation Plan", "Resolution", "Documentation"],
      },
      finance: {
        workflowId: "financial_discrepancy",
        steps: ["Detection", "Root Cause", "Correcting Entry", "Controls Review"],
      },
      itOperations: {
        workflowId: "incident_triage",
        steps: ["Alert", "Diagnosis", "Remediation", "Postmortem", "Runbook Update"],
      },
    },
  },
];

export const ENTERPRISE_TIMELINE = [
  { id: "erp", label: "ERP", description: "Centralized enterprise resource planning" },
  { id: "crm", label: "CRM", description: "Customer relationship management layer" },
  { id: "cloud", label: "Cloud", description: "Elastic infrastructure and services" },
  { id: "ai-tools", label: "AI Tools", description: "Generative and agentic capabilities" },
  {
    id: "orchestration",
    label: "Human + AI Orchestration",
    description: "Coordinating people, agents, workflows, governance, and execution",
    highlight: true,
  },
] as const;

export const DECISION_BRANCHES = [
  {
    id: "human",
    label: "Human",
    color: "primary",
    bestFor: ["Judgment", "Context", "Creativity", "Accountability", "Sensitive decisions"],
  },
  {
    id: "ai-agent",
    label: "AI Agent",
    color: "accent",
    bestFor: ["Repetitive work", "Analysis", "Generation", "High-volume tasks", "Speed"],
  },
  {
    id: "hybrid",
    label: "Hybrid",
    color: "gradient",
    bestFor: [
      "AI execution with human approval",
      "High-value workflows",
      "Governed automation",
      "Enterprise operations",
    ],
  },
] as const;
