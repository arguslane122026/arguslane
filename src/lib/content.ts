/* =====================================================================
   SITE CONTENT: sourced from "ArgusLane launch services (v1)".
   - Service, package, agent and Atlas text is copied exactly from the sheets.
   - Anything else is written to stay within what the sheets state.
   ===================================================================== */

export const navLinks = [
  { href: "/who-we-are", label: "Who we are" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/platform", label: "Platform" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "strategy"
  | "spark"
  | "agent"
  | "chart"
  | "pipeline"
  | "shield"
  | "eye"
  | "cap";

/* ------------------------------ Services ------------------------------ */

export type TierKey = "map" | "route" | "run" | "atlas" | "retainer";

export type Service = {
  id: number; // "Menu #" in the sheet
  slug: string;
  tier: TierKey;
  tierNote?: string;
  name: string;
  size: string;
  timeline: string;
  howWeWork: string[]; // Pointer 1
  whatYouGet: string[]; // Pointer 2
  goodToKnow: string; // Pointer 3
};

export const tiers: {
  key: TierKey;
  title: string;
  icon: IconName;
  description: string;
}[] = [
  {
    key: "map",
    title: "Map",
    icon: "eye",
    description: "Find where AI fits: opportunity scan, workflow mapping and use-case scoring.",
  },
  {
    key: "route",
    title: "Route",
    icon: "strategy",
    description: "Decide the path: feasibility, pilot design, vendor selection and AI policy.",
  },
  {
    key: "run",
    title: "Run",
    icon: "agent",
    description: "Redesign work around AI: process, agent specs, evaluation, training and ownership.",
  },
  {
    key: "atlas",
    title: "Atlas",
    icon: "pipeline",
    description: "Capture the rules, decision logic and exceptions that AI tools and agents rely on.",
  },
  {
    key: "retainer",
    title: "Retainer",
    icon: "shield",
    description: "Ongoing advisory: standing calls, async support and decision support.",
  },
];

export const services: Service[] = [
  {
    id: 1,
    slug: "ai-opportunity-scan",
    tier: "map",
    name: "AI opportunity scan and workflow mapping",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Process discovery: we interview teams and walk through how work actually flows",
      "Stakeholder mapping across teams, handoffs and systems",
      "Baseline of volumes, effort and turnaround time",
    ],
    whatYouGet: [
      "AI opportunity heatmap: a workflow map with AI opportunities marked",
      "Manual hotspots ranked by effort lost",
      "Shortlist of quick wins and longer-term bets",
    ],
    goodToKnow: "We need access to the people who do the work, not only their managers",
  },
  {
    id: 2,
    slug: "use-case-scoring",
    tier: "map",
    name: "Use-case scoring",
    size: "Sprint",
    timeline: "1 week",
    howWeWork: [
      "Value, risk and feasibility matrix: each use case is scored on value, risk and data readiness",
      "Scoring weights agreed with your leadership before ranking",
      "Dependency check across data, systems and teams",
    ],
    whatYouGet: [
      "Stage-gate decision: a go, wait or no-go call for every use case, with the reason",
      "Prioritised use-case portfolio",
      "Conditions that would move a wait to a go",
    ],
    goodToKnow: "We say plainly where AI should not be used",
  },
  {
    id: 4,
    slug: "feasibility-report",
    tier: "route",
    tierNote: "short version in Map",
    name: "Feasibility report",
    size: "Sprint to Project",
    timeline: "2 to 4 weeks",
    howWeWork: [
      "Techno-commercial feasibility: whether it can be done, with which tools, at what cost and risk",
      "Build, buy or partner options compared",
      "Indicative running costs at pilot and at scale",
    ],
    whatYouGet: [
      "Data readiness gap analysis: data gaps and what must be fixed first",
      "Risk register with mitigations",
      "Recommendation memo for leadership sign-off",
    ],
    goodToKnow: "You can stop here; the report stands on its own",
  },
  {
    id: 9,
    slug: "pilot-design",
    tier: "route",
    name: "Pilot design and phased rollout plan",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Proof-of-value selection: we pick the first use case to pilot and explain why",
      "Pilot scope, user group and data boundaries",
      "Baseline captured before the pilot starts",
    ],
    whatYouGet: [
      "Exit criteria and KPIs: success, stop and go criteria set before work starts",
      "Measurement plan with named owners",
      "Review checkpoints and a scale-or-stop decision",
    ],
    goodToKnow: "Includes rollout steps, owners and dependencies",
  },
  {
    id: 11,
    slug: "vendor-selection",
    tier: "route",
    name: "Tool, model and vendor selection",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Vendor-neutral evaluation: options compared against your needs, budget and existing systems",
      "Requirements split into must-have and good-to-have",
      "Security, data residency and integration checks",
    ],
    whatYouGet: [
      "Weighted scorecard: a shortlist, a recommendation and the trade-offs",
      "Total cost of ownership comparison",
      "Demo script so vendors are tested on the same tasks",
    ],
    goodToKnow: "Includes an RFP draft where one is needed",
  },
  {
    id: 49,
    slug: "ai-acceptable-use-policy",
    tier: "route",
    name: "AI acceptable-use policy",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Responsible AI policy: what staff may and may not do with AI tools",
      "Approved, restricted and banned uses with examples",
      "Approval route for new tools and use cases",
    ],
    whatYouGet: [
      "Data classification: rules for company data, customer data and approved tools",
      "Human review rules for AI output",
      "Escalation steps when something goes wrong",
    ],
    goodToKnow: "Advisory only: no audit or certification",
  },
  {
    id: 14,
    slug: "process-redesign",
    tier: "run",
    name: "Process redesign around AI",
    size: "Project",
    timeline: "3 to 8 weeks per workflow",
    howWeWork: [
      "AI-native process re-engineering: one workflow rebuilt with AI as part of it, not added on top",
      "Removal of steps that no longer need to exist",
      "Split of work between people, agents and systems",
    ],
    whatYouGet: [
      "As-is / to-be design with human-in-the-loop: before-and-after designs with human checkpoints marked",
      "Exception and fallback paths",
      "Role and SOP changes, with expected effort saved",
    ],
    goodToKnow: "Scoped per workflow",
  },
  {
    id: 20,
    slug: "agent-use-case-specs",
    tier: "run",
    name: "Agent use-case specs",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Agent scope and autonomy boundaries: what the agent does, its inputs, outputs and limits",
      "Tool and system access, with permissions",
      "Handoff rules for when a person takes over",
    ],
    whatYouGet: [
      "Agent requirements document: a PRD-style spec that any engineering team can build from",
      "Acceptance criteria and sample interactions",
      "Architecture note: single agent or multi-agent, and why",
    ],
    goodToKnow: "The build itself is not included",
  },
  {
    id: 26,
    slug: "agent-evaluation-design",
    tier: "run",
    name: "Agent evaluation design",
    size: "Sprint",
    timeline: "1 to 2 weeks",
    howWeWork: [
      "Evaluation framework: test cases and quality bars set before launch",
      "Measures for accuracy, task completion, speed and cost",
      "Scoring rubric for human reviewers",
    ],
    whatYouGet: [
      "Adversarial and guardrail testing: normal tasks, edge cases and things the agent must refuse",
      "Prompt-injection and data-leak scenarios",
      "Regression set to rerun after every change",
    ],
    goodToKnow: "You get an evaluation set and clear pass criteria",
  },
  {
    id: 63,
    slug: "ai-literacy-workshops",
    tier: "run",
    name: "AI literacy workshops",
    size: "Sprint",
    timeline: "Half-day session, plus 1 week to prepare",
    howWeWork: [
      "Role-based enablement: hands-on sessions built around the team's own tasks",
      "Short pre-session survey to set the level",
      "Practice on approved tools with safe data",
    ],
    whatYouGet: [
      "Output verification: where AI helps, where it fails and how to check output",
      "Prompting patterns for everyday work",
      "Do and don't guide for company and customer data",
    ],
    goodToKnow: "Half-day format for up to 15 people, with materials",
  },
  {
    id: 69,
    slug: "technical-product-owner",
    tier: "run",
    name: "Technical product owner as a service",
    size: "Project to Ongoing",
    timeline: "Ongoing, monthly",
    howWeWork: [
      "Fractional product ownership: a named ArgusLane product owner for your AI product, part-time",
      "Sprint planning, reviews and stakeholder updates",
      "Coordination with your engineers, vendors and partners",
    ],
    whatYouGet: [
      "Backlog and decision governance: backlog, priorities and decisions owned",
      "Decision log and roadmap kept current",
      "Release readiness and KPI reviews",
    ],
    goodToKnow: "Your team or partner does the engineering",
  },
  {
    id: 30,
    slug: "rules-decision-logic",
    tier: "atlas",
    name: "Rules, decision logic and exceptions",
    size: "Project",
    timeline: "3 to 8 weeks",
    howWeWork: [
      "Tacit knowledge capture: how decisions are really made, including edge cases",
      "Workshops with the people who make the calls",
      "Review of past exceptions, escalations and SOPs",
    ],
    whatYouGet: [
      "Decision tables and business rules: documented rules and decision trees that you own",
      "Exception catalogue with owners",
      "Version history so rule changes are traceable",
    ],
    goodToKnow: "Gives AI tools and agents a reliable source to work from",
  },
  {
    id: 74,
    slug: "advisory-retainer",
    tier: "retainer",
    name: "Advisory retainer",
    size: "Ongoing",
    timeline: "Monthly, quarterly or annual",
    howWeWork: [
      "Advisory cadence: set hours each month and a standing call",
      "Priorities agreed for each month",
      "Async support between calls",
    ],
    whatYouGet: [
      "Decision support and vendor due diligence: help with AI questions, decisions and vendor claims",
      "Second opinion on proposals and quotes",
      "Short briefing on model and tool changes that matter",
    ],
    goodToKnow: "Available monthly, quarterly or annually",
  },
];

/* ------------------------------ Packages ------------------------------ */

export type Pkg = {
  name: string;
  covers: string;
  timeline: string;
};

export const packageGroups: { title: string; blurb: string; items: Pkg[] }[] = [
  {
    title: "Advisory packages",
    blurb: "Bundled services for each stage of the journey.",
    items: [
      { name: "Map", covers: "Services 1, 2, short version of 4", timeline: "2 to 3 weeks" },
      { name: "Route", covers: "Services 4, 9, 11, 49", timeline: "4 to 8 weeks" },
      { name: "Run", covers: "Services 14, 20, 26, 63, 69; one workflow", timeline: "8 to 14 weeks per workflow" },
    ],
  },
  {
    title: "Atlas",
    blurb: "Design the standard, build it, then run it your way or ours.",
    items: [
      { name: "Atlas: design", covers: "Knowledge and control standard for your enterprise; services 28 to 31, 34 to 36", timeline: "4 to 8 weeks" },
      { name: "Atlas: build", covers: "Your company's own Atlas, delivered with your team or a partner", timeline: "6 to 12 weeks" },
      { name: "Client-owned (monthly)", covers: "Built in their environment; we maintain it", timeline: "Ongoing" },
      { name: "ArgusLane Knowledge Centre (monthly)", covers: "Managed by us, with our rulesets, governance and monitoring", timeline: "Ongoing" },
    ],
  },
  {
    title: "Retainers",
    blurb: "Monthly advisory at three levels of involvement.",
    items: [
      { name: "Retainer: Essential (monthly)", covers: "6 hours, async support", timeline: "Monthly" },
      { name: "Retainer: Growth (monthly)", covers: "15 hours, monthly review", timeline: "Monthly" },
      { name: "Retainer: Partner (monthly)", covers: "Embedded, roadmap and governance", timeline: "Monthly" },
    ],
  },
  {
    title: "Argus Agents",
    blurb: "From prototype to a multi-agent system.",
    items: [
      { name: "Agent prototype", covers: "Any Argus Agent", timeline: "2 to 4 weeks" },
      { name: "Agent in production", covers: "Single agent", timeline: "6 to 12 weeks" },
      { name: "Fleet", covers: "Multi-agent system", timeline: "12 to 20 weeks" },
    ],
  },
];

/* ------------------------------ Argus Agents ------------------------------ */

export const agents: {
  slug: string;
  name: string;
  kind: string;
  does: string;
  icon: IconName;
}[] = [
  { slug: "guide", name: "Guide", kind: "Knowledge assistant", does: "Answers staff questions from company documents", icon: "spark" },
  { slug: "scribe", name: "Scribe", kind: "Document agent", does: "Reads, extracts and checks forms and contracts", icon: "cap" },
  { slug: "navigator", name: "Navigator", kind: "Workflow agent", does: "Completes multi-step tasks with approvals", icon: "agent" },
  { slug: "concierge", name: "Concierge", kind: "Customer support agent", does: "Handles queries and escalates to people", icon: "shield" },
  { slug: "lookout", name: "Lookout", kind: "Reporting agent", does: "Pulls data and drafts summaries", icon: "chart" },
  { slug: "fleet", name: "Fleet", kind: "Multi-agent system", does: "Coordinates several agents for enterprises", icon: "pipeline" },
];

/* ------------------------------ Atlas ------------------------------ */

export type AtlasLayer = "Knowledge" | "Control" | "Intelligence" | "Action";

export const atlasLayers: { name: AtlasLayer; description: string; optional: boolean }[] = [
  { name: "Knowledge", description: "Cleaned, structured company knowledge with connectors and source-linked answers.", optional: false },
  { name: "Control", description: "Permissions, guardrails, audit trail and evaluation before and after launch.", optional: false },
  { name: "Intelligence", description: "A knowledge graph with freshness and conflict checks, added as needed.", optional: true },
  { name: "Action", description: "Workflows, reusable skills and Argus Agents connected to Atlas, added as needed.", optional: true },
];

export type AtlasItem = { item: string; layer: AtlasLayer | "All"; whenNeeded: "Standard" | "As needed" };

/** Client-facing deliverables only. Internal preparation items are not listed here. */
export const atlasStages: { stage: string; items: AtlasItem[] }[] = [
  {
    stage: "Prepare once",
    items: [
      { item: "Atlas service one-pager and pitch deck", layer: "All", whenNeeded: "Standard" },
      { item: "Proposal and statement of work template", layer: "All", whenNeeded: "Standard" },
      { item: "Contract terms: data ownership, our tooling, confidentiality, liability", layer: "Control", whenNeeded: "Standard" },
    ],
  },
  {
    stage: "Discover",
    items: [
      { item: "Scope note: departments, use cases and success measures", layer: "All", whenNeeded: "Standard" },
      { item: "Stakeholder map and knowledge owners", layer: "Control", whenNeeded: "Standard" },
      { item: "Source inventory: documents, systems and people", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Knowledge quality review: gaps, duplicates, outdated and conflicting content", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Data classification and sensitive data register", layer: "Control", whenNeeded: "Standard" },
    ],
  },
  {
    stage: "Design",
    items: [
      { item: "Company glossary", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Business rules, decision tables and exception catalogue", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Knowledge base structure and tagging scheme", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Access and permission matrix", layer: "Control", whenNeeded: "Standard" },
      { item: "Ownership and update process", layer: "Control", whenNeeded: "Standard" },
      { item: "Guardrail rulebook", layer: "Control", whenNeeded: "Standard" },
      { item: "Solution architecture and hosting choice (client-owned or Knowledge Centre)", layer: "All", whenNeeded: "Standard" },
      { item: "Knowledge graph model", layer: "Intelligence", whenNeeded: "As needed" },
    ],
  },
  {
    stage: "Build",
    items: [
      { item: "Cleaned and structured knowledge base", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Downloadable knowledge base export", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Connectors to client systems", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Retrieval setup with source links in answers", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Permissions, guardrails and audit trail switched on", layer: "Control", whenNeeded: "Standard" },
      { item: "Knowledge graph", layer: "Intelligence", whenNeeded: "As needed" },
      { item: "Freshness and conflict checks", layer: "Intelligence", whenNeeded: "As needed" },
      { item: "Workflows and reusable skills", layer: "Action", whenNeeded: "As needed" },
      { item: "Argus Agents connected to Atlas", layer: "Action", whenNeeded: "As needed" },
    ],
  },
  {
    stage: "Launch",
    items: [
      { item: "Evaluation report: accuracy, refusals and data leak tests", layer: "Control", whenNeeded: "Standard" },
      { item: "User acceptance sign-off", layer: "All", whenNeeded: "Standard" },
      { item: "User guide and admin guide", layer: "All", whenNeeded: "Standard" },
      { item: "Training sessions for users and knowledge owners", layer: "All", whenNeeded: "Standard" },
      { item: "Handover pack and runbook", layer: "All", whenNeeded: "Standard" },
    ],
  },
  {
    stage: "Run",
    items: [
      { item: "Support and response time agreement", layer: "All", whenNeeded: "Standard" },
      { item: "Monthly content and rule updates", layer: "Knowledge", whenNeeded: "Standard" },
      { item: "Monitoring and incident log", layer: "Control", whenNeeded: "Standard" },
      { item: "Re-run evaluations after every major change", layer: "Control", whenNeeded: "Standard" },
      { item: "Quarterly governance review and usage report", layer: "Control", whenNeeded: "Standard" },
    ],
  },
];

/* ------------------------------ Home / about copy ------------------------------ */

export const capabilityTicker = [
  "Map",
  "Route",
  "Run",
  "Atlas",
  "Argus Agents",
  "Retainers",
  "Vendor neutral",
  "Evaluated before launch",
];

export const processSteps = [
  { title: "Map", description: "Find where AI fits with an opportunity scan, workflow mapping and use-case scoring." },
  { title: "Route", description: "Decide the path with feasibility, pilot design, vendor selection and an AI policy." },
  { title: "Run", description: "Redesign work around AI, spec and evaluate agents, and train your teams." },
  { title: "Atlas", description: "Capture the rules and knowledge AI relies on, in a form you own and can export." },
];

export const differentiators = [
  {
    title: "Vendor neutral",
    description: "Tools, models and vendors are compared against your needs, budget and existing systems.",
  },
  {
    title: "Honest about fit",
    description: "Use-case scoring gives a go, wait or no-go call, and says where AI should not be used.",
  },
  {
    title: "You own the output",
    description: "Decision tables, business rules and the knowledge base export are yours to keep.",
  },
  {
    title: "Tested before launch",
    description: "Evaluations cover accuracy, refusals and data leaks, and re-run after every major change.",
  },
];

export const principles = [
  {
    title: "Decide before you build",
    description: "Success, stop and go criteria are set before pilot work starts.",
  },
  {
    title: "Control by design",
    description: "Permissions, guardrails and an audit trail are switched on at build, not added later.",
  },
  {
    title: "People stay in the loop",
    description: "Agents get handoff rules, approvals and human review rules for their output.",
  },
];

export const faqs = [
  {
    q: "Where should we start?",
    a: "Map is the first tier: an AI opportunity scan, use-case scoring and a short version of the feasibility report, over 2 to 3 weeks.",
  },
  {
    q: "Can we stop after the feasibility report?",
    a: "Yes. The feasibility report stands on its own, with a recommendation memo for leadership sign-off.",
  },
  {
    q: "Do you build the agents?",
    a: "Agent use-case specs do not include the build. Agent prototype, Agent in production and Fleet packages cover delivery.",
  },
  {
    q: "Where does Atlas run?",
    a: "Client-owned, built in your environment and maintained by us, or in the ArgusLane Knowledge Centre, managed by us.",
  },
];

/* ------------------------------ Services page (grouped by the problem we fix) ------------------------------ */
export type ServiceArea = {
  title: string;
  problem: string;
  fix: string;
  outcomes: string[];
};

export const serviceGroups: { title: string; intro: string; areas: ServiceArea[] }[] = [
  {
    title: "Decide where AI pays off",
    intro: "Before you spend, know what is worth building and what is not.",
    areas: [
      {
        title: "AI strategy and opportunity",
        problem: "Ideas for AI everywhere, but no clear view of where it actually helps.",
        fix: "We study how work really flows and score every idea on value, risk and data readiness.",
        outcomes: ["A map of where effort is lost", "A go, wait or no-go call on every idea", "Quick wins and longer-term bets"],
      },
      {
        title: "Feasibility and vendor choice",
        problem: "Big decisions on tools and vendors made on demos and claims.",
        fix: "We test whether it can be done, at what cost and risk, and compare options without vendor bias.",
        outcomes: ["Build, buy or partner, compared", "Security and data residency checked", "A clear recommendation for sign-off"],
      },
      {
        title: "Pilots that prove value",
        problem: "Pilots that run on with no way to tell if they worked.",
        fix: "We choose the right first use case and agree how success is judged before work starts.",
        outcomes: ["Success and stop criteria set up front", "A baseline to measure against", "A clear scale-or-stop decision"],
      },
    ],
  },
  {
    title: "Rebuild work with AI inside",
    intro: "Change how the work is done, not just the tools around it.",
    areas: [
      {
        title: "AI-native process redesign",
        problem: "AI added on top of old processes, so little really changes.",
        fix: "We rebuild one workflow at a time with AI built in, and remove the steps it no longer needs.",
        outcomes: ["Work split between people, agents and systems", "Human checkpoints where they matter", "Updated roles and procedures"],
      },
      {
        title: "Agents you can trust",
        problem: "Agents that act without clear limits, or are never tested properly.",
        fix: "We define what an agent may do and when a person takes over, then test it hard before launch.",
        outcomes: ["Clear scope, access and handoff rules", "Tests for accuracy, refusals and data leaks", "Checks you can rerun after every change"],
      },
      {
        title: "Responsible AI and policy",
        problem: "Staff using AI tools with no shared rules on data or review.",
        fix: "We set plain rules on what is allowed, which data can be used and when people must check the output.",
        outcomes: ["Approved, restricted and banned uses", "Data rules for company and customer data", "Escalation steps when something goes wrong"],
      },
    ],
  },
  {
    title: "Make it last",
    intro: "Keep AI accurate, owned and well run long after launch.",
    areas: [
      {
        title: "Knowledge and decision logic",
        problem: "The rules behind key decisions live in people's heads.",
        fix: "We capture how decisions are really made, including the exceptions, in a form you own.",
        outcomes: ["Documented rules and decision tables", "Exceptions with named owners", "A reliable source for AI tools and agents"],
      },
      {
        title: "People and enablement",
        problem: "Teams unsure how to use AI well, or how to check what it produces.",
        fix: "We run hands-on sessions built around each team's own work, on approved tools and safe data.",
        outcomes: ["Practical habits for everyday work", "Knowing when AI fails and how to check", "Clear do's and don'ts for data"],
      },
      {
        title: "Ongoing guidance",
        problem: "No one owns the AI roadmap once the project team moves on.",
        fix: "We stay alongside you, owning priorities and decisions, or as an advisor on call.",
        outcomes: ["A named product owner for your AI work", "Second opinions on vendors and proposals", "Briefings on changes that matter"],
      },
    ],
  },
];

/** URL-safe id for a service area, used for /what-we-do#anchors. */
export const areaSlug = (title: string) =>
  title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const allServiceAreas = serviceGroups.flatMap((g) => g.areas);

/* ------------------------------ Industries ------------------------------
   Sector focus for positioning. Challenges are common to each sector, not client claims. */
export type Industry = {
  slug: string;
  name: string;
  description: string;
  subsectors: string[];
  challenges: string[];
  relatedAreas: string[]; // service area titles from serviceGroups
};

export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    description: "Banks, insurers and asset managers moving AI from pilots into regulated, day-to-day work.",
    subsectors: ["Banking and capital markets", "Insurance", "Wealth and asset management"],
    challenges: [
      "Document-heavy work such as onboarding, underwriting and claims",
      "Strict rules on data, model risk and audit trails",
      "Many AI pilots, but few that reach production",
    ],
    relatedAreas: ["AI strategy and opportunity", "Agents you can trust", "Responsible AI and policy"],
  },
  {
    slug: "healthcare-and-life-sciences",
    name: "Healthcare and Life Sciences",
    description: "Hospitals, pharma and health insurers using AI while protecting patient data.",
    subsectors: ["Hospitals and providers", "Pharma and life sciences", "Health insurance"],
    challenges: [
      "Clinical and admin staff buried in documentation",
      "Sensitive patient data that cannot leave approved systems",
      "High stakes when AI output is wrong",
    ],
    relatedAreas: ["Responsible AI and policy", "Knowledge and decision logic", "Pilots that prove value"],
  },
  {
    slug: "consumer-and-retail",
    name: "Consumer and Retail",
    description: "Retailers and brands using AI across customer service, catalogues and supply chains.",
    subsectors: ["Retail and e-commerce", "Consumer goods", "Hospitality and travel"],
    challenges: [
      "High volumes of customer queries across channels",
      "Product and pricing data spread across many systems",
      "Pressure to show a return on AI spend quickly",
    ],
    relatedAreas: ["AI-native process redesign", "Agents you can trust", "Pilots that prove value"],
  },
  {
    slug: "industrials-and-energy",
    name: "Industrials and Energy",
    description: "Manufacturers, energy and logistics firms putting AI into operations and field work.",
    subsectors: ["Manufacturing", "Energy and utilities", "Logistics and supply chain"],
    challenges: [
      "Expert knowledge held by a few senior staff",
      "Procedures and manuals that are hard to search",
      "Safety rules that AI must never bend",
    ],
    relatedAreas: ["Knowledge and decision logic", "AI-native process redesign", "People and enablement"],
  },
  {
    slug: "technology-media-and-telecom",
    name: "Technology, Media and Telecom",
    description: "Software, media and telecom companies building AI into products and operations.",
    subsectors: ["Software and SaaS", "Telecom", "Media and entertainment"],
    challenges: [
      "Choosing between many fast-changing models and vendors",
      "Support and operations teams stretched by growth",
      "Shipping AI features that customers can trust",
    ],
    relatedAreas: ["Feasibility and vendor choice", "Agents you can trust", "Ongoing guidance"],
  },
  {
    slug: "government-and-public-sector",
    name: "Government and Public Sector",
    description: "Public bodies and education providers using AI to serve people fairly and transparently.",
    subsectors: ["Public services", "Education", "Infrastructure"],
    challenges: [
      "Large volumes of applications, forms and records",
      "A need for fairness, transparency and human review",
      "Data residency and security requirements",
    ],
    relatedAreas: ["Responsible AI and policy", "AI strategy and opportunity", "People and enablement"],
  },
];
