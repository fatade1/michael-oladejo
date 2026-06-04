// src/content/data.ts — All static content for the website

export const institutions = [
  "HSBC",
  "Citibank",
  "SunTrust Bank Nigeria Limited",
  "Wema Bank Plc",
  "Unity Bank Plc",
  "Polaris Bank Limited",
  "Lotus Bank Limited",
  "Absa CIB",
  "YES BANK Limited",
  "IDBI Bank Limited",
  "Tatum Bank",
  "PricewaterhouseCoopers Zambia",
];

export const metrics = [
  {
    value: "10+",
    label: "Years Leading Regulatory Data Change",
    description: "Decade of hands-on delivery across risk, finance, and regulatory reporting.",
  },
  {
    value: "12+",
    label: "Banks & Institutions Served",
    description: "Advisory and training across retail, corporate, and investment banks.",
  },
  {
    value: "4",
    label: "Regions Across Delivery & Training",
    description: "UK, West Africa, East Africa, and South Asia.",
  },
  {
    value: "50+",
    label: "Risk & Finance Teams Supported",
    description: "From board briefings to analyst-level working groups.",
  },
];

export const practiceAreas = [
  {
    id: "regulatory-reporting",
    number: "01",
    title: "Regulatory Reporting",
    description:
      "End-to-end support for Basel III/IV, COREP, FINREP, and Pillar 3. From governance and controls to submission readiness and audit evidence.",
    tags: ["Basel III/IV", "Basel 3.1", "COREP", "FINREP", "Pillar 3", "Audit Evidence"],
    longDescription:
      "Supporting banks from regulatory interpretation through to submission-ready reports. This includes governance frameworks, control design, data reconciliations, template production, and the documentation required to satisfy internal audit, external auditors, and regulators.",
    services: [
      "Basel III and Basel 3.1 implementation support",
      "COREP and FINREP reporting frameworks",
      "Pillar 3 disclosure preparation",
      "Regulatory submission readiness reviews",
      "Governance and controls design",
      "Audit evidence creation",
      "Reporting template development",
    ],
  },
  {
    id: "ifrs9-credit-risk",
    number: "02",
    title: "IFRS 9 & Credit Risk",
    description:
      "Expected Credit Loss modelling, staging, PD/LGD/EAD frameworks, overlays, validation, and board-level reporting outputs — with defensible documentation throughout.",
    tags: ["ECL", "PD/LGD/EAD", "Staging", "Model Governance", "Overlays"],
    longDescription:
      "From model conceptualisation through to production, Michael supports the full IFRS 9 lifecycle. This includes ECL methodology design, staging criteria, overlay governance, model validation, and the audit-ready documentation that credit committees, boards, and auditors require.",
    services: [
      "Expected Credit Loss framework design",
      "PD, LGD, and EAD model support",
      "Staging criteria and override governance",
      "Post-model adjustment and overlay governance",
      "Model validation and challenger model review",
      "IFRS 9 audit evidence packs",
      "Credit risk reporting outputs",
    ],
  },
  {
    id: "risk-data-transformation",
    number: "03",
    title: "Risk Data Transformation",
    description:
      "Data lineage, metadata, controlled data products, cloud migration, reconciliations, and reusable test packs — building the infrastructure behind defensible regulatory numbers.",
    tags: ["Data Lineage", "Google Cloud", "Reconciliation", "Data Quality", "Governance"],
    longDescription:
      "Risk and regulatory numbers are only as credible as the data behind them. Michael designs and delivers the controlled data architecture that makes regulatory reporting repeatable, auditable, and scalable — from raw source systems through to published outputs.",
    services: [
      "End-to-end data lineage mapping",
      "Metadata management and cataloguing",
      "Controlled data product design",
      "Cloud data migration (Google Cloud, Azure)",
      "Reusable test pack development",
      "Data quality rule design and monitoring",
      "Regulatory data workflow documentation",
    ],
  },
  {
    id: "executive-training",
    number: "04",
    title: "Executive Training",
    description:
      "Board briefings, institutional workshops, and practitioner-level training on Basel, IFRS 9, regulatory reporting, and risk data — tailored to your team.",
    tags: ["Basel Training", "IFRS 9 Training", "Board Briefing", "Workshops"],
    longDescription:
      "Training designed for real institutions: not slides and theory, but practical programmes built around the decisions your risk, finance, and governance teams actually face. Delivered virtually, in-person, or as part of a multi-day institutional programme.",
    services: [
      "Board and executive briefings on Basel and IFRS 9",
      "Risk and finance team capability development",
      "Basel III/IV and Basel 3.1 training programmes",
      "IFRS 9 ECL practitioner workshops",
      "Regulatory reporting transformation training",
      "Audit and treasury team risk literacy programmes",
      "Institution-specific custom training design",
    ],
  },
];

export const caseStudies = [
  {
    id: "rwa-hub",
    title: "A Reusable Big-Data RWA Hub",
    subtitle: "Risk-weighted asset update cycles reduced from weeks to days.",
    clientContext: "Major financial institution — Risk & Finance Transformation",
    challenge:
      "Risk-weighted asset updates were slow, manual, error-prone, and difficult to reproduce. The process created audit risk and slowed down senior reporting timelines.",
    approach: [
      "Mapped existing RWA data flows end-to-end across risk and finance systems",
      "Defined controlled risk and finance datasets on Google Cloud infrastructure",
      "Designed and built a reusable big-data RWA hub with structured data products",
      "Established data quality rules and reconciliation checkpoints throughout",
      "Created reusable test packs to validate each RWA update cycle",
    ],
    outcome: [
      "RWA update cycles reduced from multiple weeks to days",
      "Process made repeatable and scalable across reporting periods",
      "Audit-ready documentation embedded throughout the workflow",
      "Faster, more reliable capital adequacy reporting",
    ],
    featuredMetric: "Weeks → Days",
    tags: ["Basel", "RWA", "Big Data", "Google Cloud", "Controls", "Data Lineage"],
    confidential: false,
  },
  {
    id: "hsbc-risk-data",
    title: "HSBC Risk-Data & Regulatory Change",
    subtitle: "Traceable regulatory data workflows across a global banking group.",
    clientContext: "Global Tier-1 Bank — Risk Data & Regulatory Reporting",
    challenge:
      "Managing regulatory data change across a complex, multi-jurisdictional banking group required structured traceability from policy change through to published regulatory outputs.",
    approach: [
      "Supported risk-data change programmes across regulatory reporting workstreams",
      "Designed traceable mappings from regulatory requirements to data sources and calculations",
      "Created compliance evidence documentation for internal audit and regulators",
      "Built structured change management workflows for Basel III reform implementation",
    ],
    outcome: [
      "Regulatory change delivered with full audit trail",
      "Structured traceability from policy to output",
      "Evidence packs prepared for regulatory and internal audit review",
    ],
    featuredMetric: "Global Scale",
    tags: ["Basel III", "Regulatory Reporting", "Data Lineage", "Compliance Evidence"],
    confidential: false,
  },
  {
    id: "citibank-ifrs9",
    title: "IFRS 9 & Capital Adequacy at Citibank",
    subtitle: "ECL modelling framework and regulatory capital impact assessment.",
    clientContext: "Global Investment Bank — IFRS 9 & Credit Risk",
    challenge:
      "The introduction of IFRS 9 required a full review of Expected Credit Loss modelling, staging criteria, and the regulatory capital implications across multiple portfolios.",
    approach: [
      "Reviewed and documented the ECL model methodology across key portfolios",
      "Assessed staging criteria and override governance framework",
      "Mapped IFRS 9 outputs to regulatory capital reporting requirements",
      "Prepared audit evidence packs for model validation and external auditors",
    ],
    outcome: [
      "Audit-ready IFRS 9 documentation delivered",
      "Staging and override governance formalised",
      "Regulatory capital impact clearly mapped and evidenced",
    ],
    featuredMetric: "Audit Ready",
    tags: ["IFRS 9", "ECL", "Capital Adequacy", "Model Governance", "Credit Risk"],
    confidential: false,
  },
  {
    id: "traceable-mappings",
    title: "Traceable Regulatory Mappings",
    subtitle: "End-to-end compliance evidence from regulatory requirement to published output.",
    clientContext: "Regional Bank — Regulatory Compliance Programme",
    challenge:
      "Internal audit and regulatory review identified gaps in the traceability between regulatory requirements and the numbers published in regulatory returns.",
    approach: [
      "Mapped regulatory requirements to data sources, calculations, and output templates",
      "Created structured compliance evidence documents for each regulatory metric",
      "Designed and implemented a governance review process for all regulatory submissions",
    ],
    outcome: [
      "Full traceability established from requirement to output",
      "Compliance evidence available for every published regulatory figure",
      "Audit findings addressed with sustainable process changes",
    ],
    featuredMetric: "Full Traceability",
    tags: ["Regulatory Reporting", "Compliance Evidence", "Governance", "Audit"],
    confidential: true,
  },
  {
    id: "basel-training-programme",
    title: "Executive Basel & IFRS 9 Training",
    subtitle: "Institution-wide capability uplift across risk, finance, and treasury.",
    clientContext: "Nigerian Commercial Bank — Capability Development",
    challenge:
      "New regulatory requirements under Basel III and IFRS 9 required a structured training programme across the bank's risk, finance, treasury, and internal audit functions.",
    approach: [
      "Designed a custom multi-day training programme covering Basel III and IFRS 9",
      "Delivered practitioner-level workshops with case studies drawn from actual regulatory submissions",
      "Facilitated board-level briefing on capital adequacy implications",
      "Developed training materials for ongoing internal use",
    ],
    outcome: [
      "300+ staff trained across risk, finance, treasury, and audit",
      "Board briefing delivered and documented",
      "Internal training materials handed over for self-sustaining delivery",
    ],
    featuredMetric: "300+ Trained",
    tags: ["Basel III", "IFRS 9", "Training", "Board Briefing", "Capability Development"],
    confidential: false,
  },
];

export const insights = [
  {
    id: "real-test-after-recapitalisation",
    title: "The Real Test After Recapitalisation",
    publication: "ThisDay",
    date: "2024-11-15",
    excerpt:
      "Meeting the recapitalisation threshold is only the beginning. The harder question is whether Nigerian banks have the risk data infrastructure, governance, and reporting discipline to sustain what comes after.",
    url: "https://www.thisdaylive.com",
    categories: ["Banking Regulation", "Recapitalisation", "Capital Adequacy"],
    external: true,
  },
  {
    id: "why-nigerian-banks-smes",
    title: "Why Nigerian Banks Still Do Not Lend to SMEs",
    publication: "ThisDay",
    date: "2024-09-08",
    excerpt:
      "The barriers to SME lending in Nigeria are not primarily about risk appetite. They are about the absence of the credit infrastructure, data quality, and regulatory incentive structures needed to make SME lending sustainable at scale.",
    url: "https://www.thisdaylive.com",
    categories: ["SME Lending", "Credit Risk", "Financial Inclusion", "Banking Regulation"],
    external: true,
  },
  {
    id: "ifrs9-overlay-governance",
    title: "IFRS 9 Overlays: The Governance Challenge Banks Underestimate",
    publication: "BST Consulting Insights",
    date: "2024-06-20",
    excerpt:
      "Post-model adjustments and management overlays have become a central feature of IFRS 9 reporting. The question is not whether banks should apply them — it is whether the governance behind them can survive board scrutiny and audit challenge.",
    url: "#",
    categories: ["IFRS 9", "Model Governance", "Credit Risk"],
    external: false,
  },
  {
    id: "risk-data-quality-basel",
    title: "Risk Data Quality: The Foundation Basel 3.1 Will Expose",
    publication: "BST Consulting Insights",
    date: "2024-04-10",
    excerpt:
      "Basel 3.1 places greater reliance on internal data quality than any previous iteration. Banks that have deferred their data governance programmes will face material challenges when the new requirements are in force.",
    url: "#",
    categories: ["Basel", "Risk Data", "RegTech"],
    external: false,
  },
];

export const philosophyPillars = [
  {
    number: "01",
    title: "Regulatory Interpretation",
    description:
      "Understanding what regulation actually requires — not just what it says. Translating complex rule texts into practical obligations for risk, finance, and data teams.",
  },
  {
    number: "02",
    title: "Data & Model Understanding",
    description:
      "Numbers are only credible if the data behind them is understood. Mapping data flows, validating model inputs, and ensuring traceability from source to output.",
  },
  {
    number: "03",
    title: "Operating Model Design",
    description:
      "Building the processes, workflows, and team structures that make regulatory compliance sustainable — not a quarterly scramble.",
  },
  {
    number: "04",
    title: "Controls & Governance",
    description:
      "Designing the checks, approvals, and oversight mechanisms that give boards and auditors confidence in every number that leaves the institution.",
  },
  {
    number: "05",
    title: "Evidence & Documentation",
    description:
      "Creating the audit trail that proves the process — methodology documents, control logs, reconciliation evidence, and submission records.",
  },
  {
    number: "06",
    title: "Training & Adoption",
    description:
      "Ensuring that teams understand what they are doing and why. Building institutional knowledge that outlasts any individual engagement.",
  },
];

export const speakingTopics = [
  "Basel III/IV and Basel 3.1 for Financial Institutions",
  "IFRS 9 Expected Credit Loss — Practitioner Level",
  "Credit Risk Modelling and Risk-Weighted Assets",
  "Regulatory Reporting Transformation",
  "Risk Data Governance and Architecture",
  "Building Audit-Ready Evidence in Banking",
  "Banking Recapitalisation and Credit Allocation",
  "RegTech: Turning Technology into Regulatory Advantage",
];
