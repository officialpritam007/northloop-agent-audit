export interface Check {
  number: string;
  title: string;
  detail: string;
  example: string;
}

export const checks: Check[] = [
  {
    number: "01",
    title: "Permissions that outlived the task",
    detail:
      "Agents keep access long after the job that needed it ends. Northloop flags every grant with no recent use, no owner, or a scope wider than the workflow it serves.",
    example: "A refund agent still able to edit shipping addresses, 94 days after its last refund.",
  },
  {
    number: "02",
    title: "Tool access nobody signed off",
    detail:
      "Each tool an agent can call is mapped to the person who approved it and the date they did. Unapproved tools surface in the first report, not after an incident.",
    example: "A support summariser quietly calling a billing lookup added during a debugging session.",
  },
  {
    number: "03",
    title: "Runaway loops and silent retries",
    detail:
      "We trace repeated calls, retry storms, and agents handing work back and forth. You see the loop, the step that starts it, and a guardrail that stops it.",
    example: "Two triage agents reassigning the same ticket 61 times overnight, each run billed.",
  },
  {
    number: "04",
    title: "Cost that drifts without a reason",
    detail:
      "Spend is broken down by agent, tool, and outcome, so a model change or a longer prompt shows up as a line item — not a surprise at month end.",
    example: "Cost per resolved ticket up 38% after a prompt edit; resolution rate unchanged.",
  },
];

export interface PricingTier {
  name: string;
  blurb: string;
  monthly: number;
  annualPerMonth: number;
  unit: string;
  features: string[];
  featured: boolean;
  cta: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    blurb: "For a first fleet of agents and one operations owner.",
    monthly: 290,
    annualPerMonth: 232,
    unit: "per workspace / month",
    features: [
      "Up to 25 agents audited",
      "Weekly permission & cost report",
      "Loop and retry detection",
      "Email alerts for new tool access",
      "30-day run history",
    ],
    featured: false,
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    blurb: "For teams running agents across support, ops, and finance.",
    monthly: 790,
    annualPerMonth: 632,
    unit: "per workspace / month",
    features: [
      "Up to 150 agents audited",
      "Daily reports with owner assignments",
      "Approval trail for every tool grant",
      "Cost-per-outcome breakdowns",
      "Slack and email alerts",
      "13-month run history",
    ],
    featured: true,
    cta: "Start with Growth",
  },
  {
    name: "Scale",
    blurb: "For regulated or multi-team fleets that need evidence.",
    monthly: 1890,
    annualPerMonth: 1512,
    unit: "per workspace / month",
    features: [
      "Unlimited agents, multiple workspaces",
      "Continuous auditing, hourly checks",
      "Exportable audit evidence pack",
      "SSO, SCIM, and role-based access",
      "Named reviewer and quarterly review call",
    ],
    featured: false,
    cta: "Talk to us about Scale",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Does Northloop need access to our prompts or customer data?",
    answer:
      "No. Northloop reads run metadata — which agent ran, which tools it called, what it cost, and whether it finished. Prompt text and customer records stay in your systems. If a finding needs a closer look, we point to the run ID so your team can inspect it internally.",
  },
  {
    question: "How long does the first audit take?",
    answer:
      "Most teams see a first report within two working days of connecting their run logs. The report covers permissions, tool access, loops, and cost for the previous 30 days, so you start with evidence rather than a blank dashboard.",
  },
  {
    question: "Which agent platforms do you support?",
    answer:
      "Northloop works from exported run logs and webhooks, so it sits alongside the framework you already use rather than replacing it. If your agents emit structured logs with an agent name, tool calls, and token or cost figures, we can audit them.",
  },
  {
    question: "Will this slow our agents down?",
    answer:
      "No. Auditing happens after each run finishes, from logs you already produce. Nothing is inserted into the agent's execution path, so there is no added latency and no new failure point in production.",
  },
  {
    question: "What happens when you find a problem?",
    answer:
      "Each finding names an owner, shows the runs behind it, and suggests the smallest fix — revoke a grant, cap retries, approve or remove a tool. You decide what changes; Northloop verifies the fix in the next report.",
  },
  {
    question: "Can we cancel if the first report finds nothing?",
    answer:
      "Yes. Plans are monthly or annual with no lock-in beyond the term you chose, and the first report is covered by a 30-day money-back guarantee. In practice, a clean first report is rare — stale permissions alone usually justify the audit.",
  },
];

export const calculatorDefaults = {
  agents: 24,
  runsPerAgentPerDay: 180,
  costPerRun: 0.42,
  /** Share of spend Northloop audits typically classify as recoverable waste. */
  wasteRate: 0.18,
} as const;
