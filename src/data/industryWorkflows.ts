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
    id: "small_fix",
    label: "Small Fix",
    domains: {
      softwareDelivery: {
        workflowId: "bug_fix",
        steps: ["Triage", "Impact Lite", "Implement", "Tests", "Security Quick", "PR"],
      },
      hr: {
        workflowId: "minor_policy_update",
        steps: ["Review Existing", "Edit", "Compliance Check", "Publish"],
      },
      finance: {
        workflowId: "invoice_processing",
        steps: ["Validate", "PO Match", "Journal Entry", "Auto-Approve if below threshold"],
      },
      itOperations: {
        workflowId: "quick_patch",
        steps: ["Assess", "Patch", "Unit Test", "Deploy to Non-Prod", "Verify"],
      },
    },
  },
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
    id: "maintenance_upgrade",
    label: "Maintenance Upgrade",
    domains: {
      softwareDelivery: {
        workflowId: "dependency_upgrade",
        steps: ["SBOM Scan", "CVE Prioritization", "Upgrade Plan", "Test", "PR"],
      },
      hr: {
        workflowId: "benefits_renewal",
        steps: ["Plan Comparison", "Cost Analysis", "Employee Impact Model", "Communications"],
      },
      finance: {
        workflowId: "system_upgrade",
        steps: ["Vendor Change Analysis", "Impact", "Approval", "ERP/System Update"],
      },
      itOperations: {
        workflowId: "patching_cycle",
        steps: ["CVE Scan", "Prioritize by Severity", "Patch", "Regression Verify"],
      },
    },
  },
  {
    id: "large_decompose",
    label: "Large Decompose",
    domains: {
      softwareDelivery: {
        workflowId: "epic_decompose",
        steps: ["Epic", "Stories", "Child Runs", "PR Pack"],
      },
      hr: {
        workflowId: "org_restructure",
        steps: ["Design", "Role Mapping", "Impact Analysis", "Communications Plan", "Phased Execution"],
      },
      finance: {
        workflowId: "budget_cycle",
        steps: ["Departmental Rollup", "Consolidated Model", "Variance Analysis", "Board Pack"],
      },
      itOperations: {
        workflowId: "disaster_recovery",
        steps: ["RTO/RPO Analysis", "Runbook Generation", "DR Test", "Report"],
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
  {
    id: "release_process",
    label: "Release Process",
    domains: {
      softwareDelivery: {
        workflowId: "release_assist",
        steps: ["Release Notes", "Checklist", "Version Bump PR"],
      },
      hr: {
        workflowId: "policy_release",
        steps: ["Final Approval", "Publishing", "Employee Notification", "Acknowledgment Tracking"],
      },
      finance: {
        workflowId: "period_close",
        steps: ["Close Checklist", "Financial Statements", "Attestation", "Regulatory Filing"],
      },
      itOperations: {
        workflowId: "deployment",
        steps: ["Deploy Checklist", "Phased Rollout", "Monitoring Gates", "Confirm"],
      },
    },
  },
  {
    id: "compliance_validate",
    label: "Compliance Validate",
    domains: {
      softwareDelivery: {
        workflowId: "compliance_validate",
        steps: ["Scan", "Evidence Pack", "Optional Fixes"],
      },
      hr: {
        workflowId: "hr_compliance_validate",
        steps: ["Policy Audit", "Gap Remediation", "Attestation"],
      },
      finance: {
        workflowId: "financial_compliance",
        steps: ["Controls Testing", "SOX Evidence Pack", "Audit Support"],
      },
      itOperations: {
        workflowId: "itil_compliance",
        steps: ["Process Audit", "Gap Analysis", "Remediation", "Process Sign-Off"],
      },
    },
  },
];

export const APDM_EXECUTION_STAGES = [
  {
    id: "PLAN",
    messages: [
      "Understanding the request...",
      "Analyzing requirements...",
      "Preparing execution context...",
    ],
  },
  {
    id: "ORCHESTRATE",
    messages: [
      "Assigning AI agents...",
      "Identifying human reviewers...",
      "Sequencing work...",
      "Finding parallel execution opportunities...",
    ],
  },
  {
    id: "EXECUTE",
    messages: [
      "Running AI-assisted tasks...",
      "Generating outputs...",
      "Executing workflow activities...",
    ],
  },
  {
    id: "REVIEW",
    messages: [
      "Human review in progress...",
      "Validating quality...",
      "Reviewing outputs...",
    ],
  },
  {
    id: "GOVERN",
    messages: [
      "Running governance checks...",
      "Security validation...",
      "Compliance validation...",
      "Audit trail updated...",
    ],
  },
  {
    id: "DEPLOY",
    messages: [
      "Preparing delivery...",
      "Publishing output...",
      "Completing execution...",
    ],
  },
] as const;

export const APDM_ENGINE_STAGES = [
  "PLAN",
  "ORCHESTRATE",
  "EXECUTE",
  "REVIEW",
  "GOVERN",
  "DEPLOY",
] as const;

export const EXECUTION_GRAPH_NODES = [
  { id: "human", label: "Human", type: "Human" as const },
  { id: "agent", label: "AI Agent", type: "Agent" as const },
  { id: "process", label: "Process", type: "Process" as const },
  { id: "tool", label: "Tool", type: "Tool" as const },
  { id: "data", label: "Data", type: "Data" as const },
  { id: "project", label: "Project", type: "Project" as const },
  { id: "outcome", label: "Outcome", type: "Outcome" as const },
] as const;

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
