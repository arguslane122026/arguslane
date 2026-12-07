export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/why-argus-lane", label: "Why Argus Lane" },
  { href: "/industries", label: "Industries" },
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

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  description: string;
  points: string[];
  overview: string;
  deliverables: string[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "ai-strategy",
    icon: "strategy",
    title: "AI Strategy & Readiness",
    description:
      "Find where AI creates real value in your business, and build a roadmap your team can execute.",
    points: ["Opportunity mapping", "Readiness assessment", "ROI-driven roadmap"],
    overview:
      "We work with your leadership team to separate AI hype from real opportunity. Together we assess your data, systems and skills, prioritise use cases by value and feasibility, and turn them into a practical, phased roadmap.",
    deliverables: [
      "AI opportunity assessment and use-case backlog",
      "Data and technology readiness review",
      "Prioritised roadmap with business cases",
      "Operating model and governance recommendations",
    ],
    outcomes: [
      "Clarity on where to invest first",
      "Leadership alignment on AI goals",
      "A plan your team can start on straight away",
    ],
  },
  {
    slug: "generative-ai",
    icon: "spark",
    title: "Generative AI & LLM Solutions",
    description:
      "Custom assistants, copilots and knowledge search grounded in your own data.",
    points: ["RAG & enterprise search", "Custom copilots", "Content automation"],
    overview:
      "We design and build generative AI applications that use large language models safely on top of your own knowledge, documents and systems, with accuracy, security and cost built in from the start.",
    deliverables: [
      "Retrieval-augmented generation (RAG) over your content",
      "Internal copilots and customer-facing assistants",
      "Document drafting, summarisation and extraction",
      "Evaluation suites to measure answer quality",
    ],
    outcomes: [
      "Faster access to company knowledge",
      "Less time on repetitive writing and research",
      "Better, more consistent customer responses",
    ],
  },
  {
    slug: "ai-agents",
    icon: "agent",
    title: "AI Agents & Automation",
    description:
      "Autonomous agents that handle multi-step workflows across your tools and systems.",
    points: ["Workflow agents", "Tool & API integration", "Human-in-the-loop design"],
    overview:
      "AI agents can plan, use tools and complete multi-step tasks. We identify workflows where agents add value, connect them to your systems through secure APIs, and design the right checkpoints for human review.",
    deliverables: [
      "Workflow analysis and agent design",
      "Integrations with CRMs, ERPs, ticketing and more",
      "Guardrails, permissions and audit logging",
      "Human-in-the-loop review and escalation",
    ],
    outcomes: [
      "Hours of manual work automated each week",
      "Faster turnaround on routine processes",
      "Teams focused on higher-value work",
    ],
  },
  {
    slug: "machine-learning",
    icon: "chart",
    title: "Machine Learning & Analytics",
    description:
      "Predictive models that forecast demand, flag risk and personalise customer experiences.",
    points: ["Forecasting", "Classification & scoring", "Recommendation systems"],
    overview:
      "We build machine learning models that turn your historical data into predictions you can act on, from demand forecasts and churn scores to fraud detection and personalised recommendations.",
    deliverables: [
      "Data exploration and feature engineering",
      "Custom predictive and classification models",
      "Recommendation and personalisation engines",
      "Dashboards that put predictions in front of decision makers",
    ],
    outcomes: [
      "Better planning and forecasting",
      "Earlier detection of risk and churn",
      "More relevant customer experiences",
    ],
  },
  {
    slug: "computer-vision",
    icon: "eye",
    title: "Computer Vision",
    description:
      "Turn images and video into structured insight for inspection, monitoring and documents.",
    points: ["Visual inspection", "Document intelligence", "Video analytics"],
    overview:
      "We apply computer vision to automate visual tasks: spotting defects on a production line, reading and extracting data from documents, or monitoring video feeds for events that matter.",
    deliverables: [
      "Image and video data strategy",
      "Detection, classification and segmentation models",
      "Document OCR and data extraction pipelines",
      "Edge or cloud deployment",
    ],
    outcomes: [
      "Consistent, automated visual checks",
      "Less manual data entry",
      "Real-time awareness from camera feeds",
    ],
  },
  {
    slug: "data-engineering-mlops",
    icon: "pipeline",
    title: "Data Engineering & MLOps",
    description:
      "Reliable data foundations and production pipelines that keep models accurate over time.",
    points: ["Data pipelines", "Model deployment", "Monitoring & retraining"],
    overview:
      "AI is only as good as the data and infrastructure behind it. We build clean, governed data pipelines and the MLOps tooling to deploy, monitor and retrain models reliably in production.",
    deliverables: [
      "Data pipelines, warehouses and lakehouses",
      "CI/CD for machine learning models",
      "Model monitoring, drift detection and alerting",
      "Cost and performance optimisation",
    ],
    outcomes: [
      "Trustworthy, well-organised data",
      "Models that stay accurate after launch",
      "Faster, safer releases",
    ],
  },
  {
    slug: "responsible-ai",
    icon: "shield",
    title: "Responsible AI & Governance",
    description:
      "Policies, evaluations and guardrails so your AI is safe, compliant and trustworthy.",
    points: ["Risk & bias audits", "Model evaluation", "AI policy frameworks"],
    overview:
      "We help you adopt AI responsibly, with clear policies, risk assessments and technical guardrails that meet regulatory expectations and earn the trust of customers and employees.",
    deliverables: [
      "AI policy and acceptable-use frameworks",
      "Risk, bias and fairness assessments",
      "Model evaluation and red-teaming",
      "Regulatory readiness support",
    ],
    outcomes: [
      "Reduced legal and reputational risk",
      "Confidence to scale AI across the business",
      "Transparent, explainable AI systems",
    ],
  },
  {
    slug: "ai-training",
    icon: "cap",
    title: "AI Training & Enablement",
    description:
      "Upskill leaders and teams so AI adoption sticks long after the project ends.",
    points: ["Executive workshops", "Team bootcamps", "Prompting best practices"],
    overview:
      "Lasting AI adoption depends on people. We run hands-on training for executives, technical teams and everyday users, tailored to your tools, your data and your use cases.",
    deliverables: [
      "Executive AI briefings and strategy workshops",
      "Hands-on bootcamps for technical teams",
      "Practical AI and prompting training for all staff",
      "Internal playbooks and champion programmes",
    ],
    outcomes: [
      "A confident, AI-literate workforce",
      "Higher adoption of new AI tools",
      "Less reliance on outside help over time",
    ],
  },
];

export const processSteps = [
  {
    title: "Discover",
    description:
      "We learn your goals, data and constraints, and identify the highest-impact AI opportunities.",
    activities: [
      "Stakeholder interviews and workshops",
      "Data and systems audit",
      "Use-case identification and prioritisation",
    ],
  },
  {
    title: "Design",
    description:
      "We define the solution architecture, success metrics and a clear, phased delivery plan.",
    activities: [
      "Solution architecture and model selection",
      "Success metrics and evaluation plan",
      "Security, privacy and risk review",
    ],
  },
  {
    title: "Build",
    description:
      "We prototype fast, validate with real users and iterate to a production-grade system.",
    activities: [
      "Rapid prototype or proof of concept",
      "User testing and iteration",
      "Production engineering and integration",
    ],
  },
  {
    title: "Scale",
    description:
      "We deploy, monitor and hand over, with training so your team owns the outcome.",
    activities: [
      "Deployment and monitoring",
      "Documentation and knowledge transfer",
      "Team training and ongoing optimisation",
    ],
  },
];

export const engagementModels = [
  {
    title: "Advisory",
    description:
      "Strategic guidance, assessments and workshops to shape your AI direction and decisions.",
    bestFor: "Leaders defining an AI strategy",
  },
  {
    title: "Project delivery",
    description:
      "A dedicated team that takes a defined AI solution from idea through to production.",
    bestFor: "A specific use case ready to build",
  },
  {
    title: "Ongoing partnership",
    description:
      "Continuous support to expand, optimise and govern your AI portfolio over time.",
    bestFor: "Organisations scaling AI across teams",
  },
];

export const differentiators = [
  {
    title: "Outcome first",
    description:
      "Every engagement starts with a measurable business goal, not a technology looking for a problem.",
  },
  {
    title: "Vendor neutral",
    description:
      "We pick the right models and platforms for your needs, with no lock-in to any single provider.",
  },
  {
    title: "Secure by design",
    description:
      "Privacy, security and compliance are built into every solution from day one.",
  },
  {
    title: "Built to hand over",
    description:
      "Clean documentation and team enablement mean you are never dependent on us to run what we build.",
  },
];

export const principles = [
  {
    title: "Clarity over complexity",
    description:
      "We explain AI in plain language and recommend the simplest solution that solves the problem.",
  },
  {
    title: "Evidence over opinion",
    description:
      "We prototype early and measure results, so decisions are based on data rather than assumptions.",
  },
  {
    title: "Partnership over dependency",
    description:
      "We build capability inside your team so the value of AI keeps growing after we step back.",
  },
];

export const industries = [
  {
    name: "Financial Services",
    description: "Smarter risk decisions, faster operations and better client service.",
    useCases: ["Fraud and anomaly detection", "Credit and risk scoring", "Automated document review"],
  },
  {
    name: "Healthcare",
    description: "Support clinicians and staff while protecting patient data.",
    useCases: ["Clinical documentation assistants", "Patient triage and scheduling", "Medical image analysis"],
  },
  {
    name: "Retail & E-commerce",
    description: "Personal experiences and leaner operations from store to screen.",
    useCases: ["Product recommendations", "Demand forecasting", "AI shopping assistants"],
  },
  {
    name: "Manufacturing",
    description: "Higher quality and less downtime on the production floor.",
    useCases: ["Visual defect inspection", "Predictive maintenance", "Supply chain optimisation"],
  },
  {
    name: "Logistics",
    description: "Better visibility and efficiency across every route and warehouse.",
    useCases: ["Route optimisation", "Delivery time prediction", "Automated shipment documents"],
  },
  {
    name: "Education",
    description: "Personalised learning and lighter admin for educators.",
    useCases: ["AI tutors and study assistants", "Automated grading support", "Student success analytics"],
  },
  {
    name: "Real Estate",
    description: "Faster deals and smarter portfolio decisions.",
    useCases: ["Property valuation models", "Lease and contract analysis", "Lead qualification agents"],
  },
  {
    name: "SaaS & Technology",
    description: "Ship AI features your customers love, faster.",
    useCases: ["In-product AI copilots", "Support automation", "Usage and churn prediction"],
  },
];

export const faqs = [
  {
    q: "We are new to AI. Where should we start?",
    a: "Most clients start with a short strategy and readiness engagement. It identifies your highest-value opportunities and gives you a clear, prioritised plan before you commit to building anything.",
  },
  {
    q: "Which AI models and platforms do you work with?",
    a: "We are vendor neutral. We work across the leading commercial and open-source models and the major cloud platforms, and recommend whatever best fits your needs, budget and data requirements.",
  },
  {
    q: "How do you keep our data secure?",
    a: "Security and privacy are part of every design. We follow least-privilege access, can deploy within your own cloud environment, and agree data handling terms with you before work begins.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. During discovery we agree a phased plan with clear milestones, so you see working results early rather than waiting until the end.",
  },
  {
    q: "Will our team be able to maintain what you build?",
    a: "Yes. Every engagement includes documentation and knowledge transfer, and we can provide training so your team can run and improve the solution independently.",
  },
];
