export const toneImage = {
  blue: '/textures/blue.png',
  green: '/textures/green.png',
  teal: '/textures/teal.png',
  copper: '/textures/copper.png',
  amber: '/textures/amber.png',
  slate: '/textures/slate.png',
  crimson: '/textures/crimson.png',
  plum: '/textures/plum.png',
}

export const toneText = {
  blue: 'text-blue',
  green: 'text-green',
  teal: 'text-teal',
  copper: 'text-copper',
  amber: 'text-amber',
  slate: 'text-slate',
  crimson: 'text-crimson',
  plum: 'text-plum',
}

export const toneBg = {
  blue: 'bg-blue',
  green: 'bg-green',
  teal: 'bg-teal',
  copper: 'bg-copper',
  amber: 'bg-amber',
  slate: 'bg-slate',
  crimson: 'bg-crimson',
  plum: 'bg-plum',
}

export const tones = ['blue', 'green', 'teal', 'copper', 'amber', 'slate', 'crimson', 'plum']

export const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Technology', href: '/technology' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export const services = [
  {
    slug: 'edtech',
    name: 'EdTech',
    tone: 'blue',
    summary: 'Education technology platforms, including multiple CRM and ERP solutions.',
    positioning:
      'Intelligent platforms that help education organizations manage relationships, operations, and learning ecosystems.',
    overview:
      'EdTech at Sofsure brings CRM and ERP solutions together with digital learning platforms, so the relationship side and the operational side of an institution work from the same picture.',
    audience: [
      'Education providers and institutions',
      'EdTech organizations',
      'Training and learning teams',
      'Administrators and management',
    ],
    challenges: [
      'Enquiries, applications, and admissions tracked across disconnected tools.',
      'Student records, fees, attendance, and staff data held in separate systems.',
      'Inconsistent communication with learners, parents, and stakeholders.',
      'Limited reporting for management decisions.',
    ],
    groups: [
      {
        title: 'CRM solutions',
        blurb: 'Relationship management from first enquiry through ongoing engagement.',
        items: [
          'Student and learner relationship management',
          'Admission and enquiry management',
          'Lead and applicant tracking',
          'Communication and engagement workflows',
          'Support and service request management',
          'Reporting and engagement analytics',
        ],
      },
      {
        title: 'ERP solutions',
        blurb: 'The administrative backbone for institutional operations.',
        items: [
          'Institutional administration',
          'Student information and records',
          'Fees and finance workflows',
          'Human resources and staff administration',
          'Timetable, attendance, and academic operations',
          'Management reports and dashboards',
        ],
      },
      {
        title: 'Learning platforms',
        blurb: 'Digital learning and education-focused experiences.',
        items: [
          'LMS integrations or platforms',
          'Digital learning and course delivery',
          'Assessment and examination workflows',
          'Learning analytics and progress reporting',
          'Education portals and mobile experiences',
        ],
      },
    ],
    workflow: [
      { title: 'Enquiry', text: 'Capture and qualify interest in one place.' },
      { title: 'Admission', text: 'Move applicants through a clear, tracked process.' },
      { title: 'Enrolment', text: 'Create the student record once and reuse it.' },
      { title: 'Operations', text: 'Run fees, attendance, timetables, and staff workflows.' },
      { title: 'Reporting', text: 'Give management a current view of the institution.' },
    ],
    technology: [
      'Web and mobile interfaces',
      'REST APIs and webhooks',
      'PostgreSQL',
      'Role-based access',
      'LMS integration',
    ],
    mock: {
      window: 'EdTech CRM',
      title: 'Admissions pipeline',
      meta: 'Enquiries and applications, current intake',
      stats: [
        { label: 'Enquiries', value: '1,284', note: 'this intake' },
        { label: 'Applications', value: '412', note: '32% of enquiries' },
        { label: 'Enrolled', value: '186', note: '45% of applications' },
      ],
      series: [12, 18, 26, 31, 44, 52, 61, 74, 88],
      rows: [
        { a: 'Undergraduate', b: 'Counselling', pill: '148 open' },
        { a: 'Postgraduate', b: 'Document check', pill: '64 open' },
        { a: 'Short courses', b: 'Fee pending', pill: '37 open' },
        { a: 'Transfers', b: 'Review', pill: '12 open' },
      ],
      templates: [
        {
          title: 'Enquiry management',
          lines: [
            ['New today', '42'],
            ['Awaiting reply', '9'],
          ],
        },
        {
          title: 'Fee collection',
          lines: [
            ['Collected', '72%'],
            ['Due this week', '118'],
          ],
        },
        {
          title: 'Attendance',
          lines: [
            ['Present', '94%'],
            ['Flagged', '6'],
          ],
        },
        {
          title: 'Staff records',
          lines: [
            ['Active', '212'],
            ['Leave requests', '4'],
          ],
        },
      ],
    },
  },
  {
    slug: 'governance',
    name: 'Governance',
    tone: 'green',
    summary: 'Digital solutions across Rural Development, Civic Tech, and E-commerce.',
    positioning:
      'Connected digital systems that improve service delivery, access, participation, and operational coordination.',
    overview:
      'Governance is the umbrella for three subdomains: Rural Development, Civic Tech, and E-commerce. Each has its own problems and capabilities, and all share a focus on accessible, transparent service delivery.',
    audience: [
      'Government departments and public institutions',
      'Rural development and civic service organizations',
      'E-commerce operators in governance-related ecosystems',
      'Program and service delivery teams',
    ],
    challenges: [
      'Services and information that are hard to reach, especially in local languages.',
      'Grievances and requests without clear tracking or resolution status.',
      'Programs and beneficiaries monitored through manual reporting.',
      'Sellers, catalogs, and orders managed across fragmented systems.',
    ],
    groups: [
      {
        title: 'Rural Development',
        blurb: 'Tools that improve access to information and services.',
        items: [
          'Digital rural service delivery and information systems',
          'Agricultural and community information platforms',
          'Local-language digital access and assistance',
          'Program, resource, and beneficiary workflows',
          'Development monitoring and reporting',
        ],
      },
      {
        title: 'Civic Tech',
        blurb: 'Accessible and transparent service experiences.',
        items: [
          'Citizen engagement and communication platforms',
          'Grievance intake, tracking, and resolution workflows',
          'Digital public-service access',
          'Civic information and data platforms',
          'Issue reporting and service-request management',
        ],
      },
      {
        title: 'E-commerce',
        blurb: 'Digital commerce and marketplace systems.',
        items: [
          'Product discovery and catalog management',
          'Customer experience and communication workflows',
          'Order, payment, and fulfilment integrations',
          'Vendor and seller management',
          'Commerce analytics and operational dashboards',
        ],
      },
    ],
    workflow: [
      { title: 'Intake', text: 'Receive requests through accessible channels.' },
      { title: 'Routing', text: 'Send each case to the responsible team.' },
      { title: 'Resolution', text: 'Track progress with clear status for everyone.' },
      { title: 'Reporting', text: 'Monitor delivery and surface what needs attention.' },
    ],
    technology: [
      'Multilingual interfaces',
      'Workflow engines',
      'Secure connectors',
      'Dashboards and reporting',
      'Accessibility-first UI',
    ],
    mock: {
      window: 'Civic Tech',
      title: 'Grievance tracker',
      meta: 'Service requests by ward, last 30 days',
      stats: [
        { label: 'Received', value: '2,946', note: 'last 30 days' },
        { label: 'Resolved', value: '2,512', note: '85% closed' },
        { label: 'Median time', value: '3.2 d', note: 'to resolution' },
      ],
      series: [20, 24, 23, 35, 41, 40, 52, 58, 66],
      rows: [
        { a: 'Water supply', b: 'Ward 14', pill: 'Assigned' },
        { a: 'Street lighting', b: 'Ward 6', pill: 'In progress' },
        { a: 'Road repair', b: 'Ward 21', pill: 'Resolved' },
        { a: 'Sanitation', b: 'Ward 9', pill: 'Assigned' },
      ],
      templates: [
        {
          title: 'Beneficiary records',
          lines: [
            ['Enrolled', '18,402'],
            ['Pending review', '236'],
          ],
        },
        {
          title: 'Scheme monitoring',
          lines: [
            ['On track', '14'],
            ['Needs attention', '3'],
          ],
        },
        {
          title: 'Seller onboarding',
          lines: [
            ['Active sellers', '642'],
            ['In review', '28'],
          ],
        },
        {
          title: 'Order dashboard',
          lines: [
            ['Today', '1,120'],
            ['Fulfilled', '96%'],
          ],
        },
      ],
    },
  },
  {
    slug: 'ai-model',
    name: 'AI Model',
    tone: 'teal',
    summary: 'AI model development, agentic AI systems, and autonomous multi-agent workflows.',
    positioning: 'Designing and developing AI models and autonomous agents that turn data into useful intelligence.',
    overview:
      'AI Model covers the full model and agentic AI lifecycle: from defining the problem and preparing data, through training, evaluation, and tool-using agent orchestration, to governed deployment, integration, and ongoing improvement.',
    audience: [
      'Businesses seeking custom AI models and agentic automation',
      'Institutions with data and multi-step workflows they want to automate',
      'Product teams integrating applied AI and tool-calling agents',
      'Operations teams exploring prediction, reasoning, and human-in-the-loop agents',
    ],
    challenges: [
      'Unclear whether a problem needs a predictive model, a retrieval pipeline, or an autonomous agent.',
      'Data that is incomplete, inconsistent, or disconnected from operational tools.',
      'Models and LLM agents that work in demos but lack guardrails, tool permissions, or audit trails.',
      'No plan for monitoring drift, hallucinations, or quality after release.',
    ],
    groups: [
      {
        title: 'Model lifecycle',
        blurb: 'From feasibility to a monitored, versioned model.',
        items: [
          'Problem definition and feasibility assessment',
          'Data preparation, cleaning, and feature engineering',
          'Model selection and experimentation',
          'Training, fine-tuning, and evaluation',
          'Deployment and API integration',
          'Monitoring, versioning, and improvement',
        ],
      },
      {
        title: 'Agentic AI & agents',
        blurb: 'Goal-directed agents that plan, call tools, and collaborate safely.',
        items: [
          'Autonomous task-planning and reasoning agents',
          'Multi-agent orchestration and role delegation',
          'Tool-use, function calling, and API action connectors',
          'Memory, state management, and RAG knowledge grounding',
          'Human-in-the-loop approval gates and action guardrails',
          'Agent trace logging, evals, and reliability monitoring',
        ],
      },
      {
        title: 'Model families & responsible delivery',
        blurb: 'Core model capabilities backed by validation and oversight.',
        items: [
          'Classification, prediction, and forecasting',
          'Natural language processing and computer vision',
          'Recommendation, ranking, and anomaly detection',
          'Validation, performance testing, and error analysis',
          'Documented evaluation methods and clear operational limits',
        ],
      },
    ],
    workflow: [
      { title: 'Define', text: 'Frame the problem, agent boundaries, and feasibility.' },
      { title: 'Prepare', text: 'Clean data, structure knowledge bases, and define tool contracts.' },
      { title: 'Build & Train', text: 'Train models, tune prompts, and wire agent orchestration.' },
      { title: 'Evaluate', text: 'Validate accuracy, tool safety, and failure modes.' },
      { title: 'Deploy', text: 'Integrate through APIs with guardrails, traces, and continuous monitoring.' },
    ],
    technology: [
      'Python',
      'PyTorch',
      'Scikit-learn',
      'Agentic AI & tool-calling',
      'Multi-agent workflows',
      'Embeddings and RAG',
      'Model & agent APIs',
    ],
    mock: {
      window: 'AI Model & Agents',
      title: 'Model & agent evaluation run',
      meta: 'Classifier v3 + ops triage agent, held-out validation set',
      stats: [
        { label: 'Eval cases', value: '12,400', note: 'validation split' },
        { label: 'Agent steps', value: '99.2%', note: 'valid tool calls' },
        { label: 'Checks', value: '6 of 7', note: '1 human gate' },
      ],
      series: [14, 30, 43, 52, 60, 66, 70, 73, 75],
      rows: [
        { a: 'Data validation', b: 'Schema and drift', pill: 'Passed' },
        { a: 'Agent tool guard', b: 'Permission & sandbox check', pill: 'Passed' },
        { a: 'Error & trace audit', b: 'Per-class & step review', pill: 'In review' },
        { a: 'API contract', b: 'Latency & fallback budget', pill: 'Passed' },
      ],
      templates: [
        {
          title: 'Data & RAG prep',
          lines: [
            ['Rows cleaned', '98%'],
            ['Indexed chunks', '14.2k'],
          ],
        },
        {
          title: 'Agent orchestration',
          lines: [
            ['Active agents', '6'],
            ['Approval gates', '3'],
          ],
        },
        {
          title: 'Deployment',
          lines: [
            ['Version', 'v3.2'],
            ['Endpoint', 'Staging'],
          ],
        },
        {
          title: 'Trace & drift monitor',
          lines: [
            ['Drift', 'Stable'],
            ['Guard alerts', '0'],
          ],
        },
      ],
    },
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    tone: 'copper',
    summary: 'Technology solutions for logistics and operational workflows.',
    positioning: 'Connected technology for more visible, coordinated, and efficient logistics operations.',
    overview:
      'Logistics is a dedicated service area for the systems that keep goods moving: fleet and asset management, shipment tracking, dispatch coordination, warehouse workflows, and the reporting that ties them together.',
    audience: [
      'Logistics operators',
      'Supply-chain organizations',
      'Fleet and dispatch teams',
      'Warehouse and inventory managers',
    ],
    challenges: [
      'Shipments that cannot be seen between dispatch and delivery.',
      'Routes and dispatch planned by hand.',
      'Warehouse and inventory data out of step with operations.',
      'Delays noticed only after they affect customers.',
    ],
    groups: [
      {
        title: 'Fleet and assets',
        blurb: 'Know where vehicles and assets are, and how they are used.',
        items: [
          'Fleet and asset management systems',
          'Route planning and optimization',
          'Operational dashboards and alerts',
          'Predictive analytics where data supports it',
        ],
      },
      {
        title: 'Shipments and dispatch',
        blurb: 'Coordinate movement from dispatch to delivery.',
        items: [
          'Shipment and consignment tracking',
          'Dispatch and delivery coordination',
          'Status updates and exception handling',
          'Data integration across logistics systems',
        ],
      },
      {
        title: 'Warehouse and visibility',
        blurb: 'Connect inventory with the rest of the supply chain.',
        items: [
          'Warehouse and inventory workflows',
          'Supply-chain visibility and reporting',
          'Stock movement records',
          'Management dashboards',
        ],
      },
    ],
    workflow: [
      { title: 'Plan', text: 'Plan routes, loads, and capacity.' },
      { title: 'Dispatch', text: 'Assign vehicles and coordinate handover.' },
      { title: 'Track', text: 'Follow consignments and surface exceptions.' },
      { title: 'Deliver', text: 'Confirm delivery and close the loop.' },
      { title: 'Analyse', text: 'Review performance and improve the next run.' },
    ],
    technology: [
      'Real-time tracking',
      'WebSockets and webhooks',
      'Mapping integrations',
      'Data pipelines',
      'Operational dashboards',
    ],
    mock: {
      window: 'Logistics',
      title: 'Shipment tracking',
      meta: 'Consignments in transit, today',
      stats: [
        { label: 'In transit', value: '318', note: 'across 42 routes' },
        { label: 'On time', value: '91%', note: 'of deliveries' },
        { label: 'Exceptions', value: '7', note: '3 need action' },
      ],
      series: [30, 34, 33, 46, 50, 49, 63, 70, 78],
      rows: [
        { a: 'CN-20418', b: 'North hub to depot 4', pill: 'On time' },
        { a: 'CN-20422', b: 'Port to warehouse 2', pill: '+25 min' },
        { a: 'CN-20431', b: 'Depot 1 to retail', pill: 'On time' },
        { a: 'CN-20437', b: 'West hub to depot 7', pill: 'Rerouted' },
      ],
      templates: [
        {
          title: 'Fleet planning',
          lines: [
            ['Vehicles out', '64'],
            ['Idle', '5'],
          ],
        },
        {
          title: 'Delay alerts',
          lines: [
            ['Open', '7'],
            ['Notified', '4'],
          ],
        },
        {
          title: 'Warehouse stock',
          lines: [
            ['SKUs', '3,410'],
            ['Low stock', '22'],
          ],
        },
        {
          title: 'Dispatch board',
          lines: [
            ['Scheduled', '128'],
            ['Loading', '11'],
          ],
        },
      ],
    },
  },
  {
    slug: 'financial-solutions',
    name: 'Financial Solutions',
    tone: 'amber',
    summary: 'Intelligent financial operations, reconciliation, risk analytics, and compliance workflows.',
    positioning: 'Accurate, auditable financial platforms and AI workflows built for control and clarity.',
    overview:
      'Financial Solutions brings automated reconciliation, billing and ledger workflows, anomaly detection, and audit-ready reporting into connected systems that reduce manual close cycles and operational risk.',
    audience: [
      'Financial services and fintech teams',
      'Enterprise finance and accounting operations',
      'Lending, payments, and treasury teams',
      'Risk, audit, and compliance leaders',
    ],
    challenges: [
      'Settlements, invoices, and bank feeds reconciled manually across spreadsheets.',
      'Delayed visibility into cash position, receivables, and aging balances.',
      'Fraudulent or anomalous transactions flagged too late in the cycle.',
      'Audit trails and regulatory reports assembled by hand at period end.',
    ],
    groups: [
      {
        title: 'Core finance & reconciliation',
        blurb: 'Automated matching, billing, and ledger accuracy.',
        items: [
          'Automated payment and ledger reconciliation',
          'Invoicing, billing, and subscription workflows',
          'Accounts payable and receivable automation',
          'Multi-entity financial reporting and close dashboards',
          'Payment gateway and banking API integrations',
        ],
      },
      {
        title: 'Risk & fraud intelligence',
        blurb: 'Detect anomalies and score credit risk with clear evidence.',
        items: [
          'Real-time transaction anomaly and fraud scoring',
          'Credit underwriting and default risk models',
          'Document extraction for KYC, invoices, and statements',
          'Cash-flow forecasting and liquidity modeling',
          'Explainable risk flags for analyst review',
        ],
      },
      {
        title: 'Governance & compliance',
        blurb: 'Immutable logs, permissions, and regulatory readiness.',
        items: [
          'Role-based approvals and maker-checker workflows',
          'Immutable audit logs and change history',
          'AML and KYC verification workflows',
          'Automated compliance and regulatory reporting',
          'Controlled data retention and encryption',
        ],
      },
    ],
    workflow: [
      { title: 'Ingest', text: 'Capture transactions, invoices, and bank feeds securely.' },
      { title: 'Validate', text: 'Normalize records and run schema and policy checks.' },
      { title: 'Reconcile', text: 'Match entries automatically and isolate exceptions.' },
      { title: 'Assess', text: 'Score risk, surface anomalies, and route approvals.' },
      { title: 'Report', text: 'Deliver audit-ready ledgers and live financial visibility.' },
    ],
    technology: [
      'PostgreSQL',
      'Python FastAPI',
      'Event-driven ledgers',
      'Anomaly & risk models',
      'Audit logging & RBAC',
    ],
    mock: {
      window: 'Financial Solutions',
      title: 'Reconciliation & risk monitor',
      meta: 'Daily settlement batches, last 24 hours',
      stats: [
        { label: 'Matched', value: '99.4%', note: '48,210 entries' },
        { label: 'Exceptions', value: '19', note: 'queued for review' },
        { label: 'Risk alerts', value: '4', note: '2 high priority' },
      ],
      series: [42, 49, 55, 61, 68, 74, 81, 86, 92],
      rows: [
        { a: 'BATCH-904', b: 'Gateway settlement', pill: 'Reconciled' },
        { a: 'INV-4412', b: 'Amount variance check', pill: 'Needs review' },
        { a: 'TXN-88210', b: 'Velocity anomaly rule', pill: 'Flagged' },
        { a: 'PAY-3109', b: 'Vendor payout run', pill: 'Approved' },
      ],
      templates: [
        {
          title: 'Ledger matching',
          lines: [
            ['Auto-matched', '99.4%'],
            ['Unmatched', '19'],
          ],
        },
        {
          title: 'Receivables aging',
          lines: [
            ['Current', '$1.42M'],
            ['Overdue >30d', '$84k'],
          ],
        },
        {
          title: 'Risk screening',
          lines: [
            ['Screened', '12,840'],
            ['Escalated', '4'],
          ],
        },
        {
          title: 'Approval queue',
          lines: [
            ['Pending sign-off', '7'],
            ['SLA on track', '100%'],
          ],
        },
      ],
    },
  },
  {
    slug: 'supply-chain',
    name: 'Supply Chain',
    tone: 'slate',
    summary: 'End-to-end supply chain planning, procurement, demand forecasting, and supplier visibility.',
    positioning: 'Resilient, data-driven supply chain systems that connect procurement, inventory, and demand.',
    overview:
      'Supply Chain connects upstream suppliers, demand forecasting, procurement workflows, and multi-tier inventory visibility so organizations spot bottlenecks early and balance stock across networks.',
    audience: [
      'Manufacturing and distribution enterprises',
      'Procurement and sourcing teams',
      'Demand planning and S&OP leaders',
      'Multi-site inventory and operations managers',
    ],
    challenges: [
      'Demand forecasts disconnected from procurement and production schedules.',
      'Limited visibility into tier-one and tier-two supplier lead times and risks.',
      'Stockouts at high-demand nodes alongside excess inventory elsewhere.',
      'Purchase orders, ASN notices, and supplier scorecards tracked manually.',
    ],
    groups: [
      {
        title: 'Demand & inventory planning',
        blurb: 'Forecast demand and optimize stock levels across locations.',
        items: [
          'AI-assisted demand forecasting and seasonality modeling',
          'Multi-echelon inventory optimization and safety stock rules',
          'Automated reorder point and replenishment triggers',
          'Scenario simulation for supply disruptions',
          'S&OP planning dashboards and variance tracking',
        ],
      },
      {
        title: 'Procurement & supplier portals',
        blurb: 'Streamline sourcing, purchase orders, and vendor performance.',
        items: [
          'Supplier onboarding, catalogs, and contract tracking',
          'Purchase order lifecycle and ASN management',
          'Vendor lead-time, fill-rate, and quality scorecards',
          'RFQ workflows and bid comparison tools',
          'ERP and EDI/API supplier integrations',
        ],
      },
      {
        title: 'Network control tower',
        blurb: 'End-to-end visibility from raw materials to customer fulfilment.',
        items: [
          'Cross-tier supply chain control tower dashboards',
          'Bottleneck, lead-time drift, and disruption alerts',
          'Batch, lot, and serial traceability workflows',
          'Order allocation and fulfilment prioritization',
          'Carbon, waste, and sustainability reporting metrics',
        ],
      },
    ],
    workflow: [
      { title: 'Forecast', text: 'Model demand signals across regions, channels, and SKUs.' },
      { title: 'Source', text: 'Generate replenishment plans and align supplier orders.' },
      { title: 'Coordinate', text: 'Track production milestones, ASNs, and inbound lead times.' },
      { title: 'Balance', text: 'Reallocate stock dynamically as demand or supply shifts.' },
      { title: 'Optimize', text: 'Review supplier performance and refine planning parameters.' },
    ],
    technology: [
      'Forecasting models',
      'ETL / ELT pipelines',
      'PostgreSQL',
      'REST APIs & webhooks',
      'Control tower dashboards',
    ],
    mock: {
      window: 'Supply Chain',
      title: 'Network control tower',
      meta: 'Active purchase orders & stock health, this week',
      stats: [
        { label: 'Fill rate', value: '96.8%', note: 'across 18 suppliers' },
        { label: 'Open POs', value: '244', note: '11 delayed' },
        { label: 'Stock cover', value: '28 d', note: 'network average' },
      ],
      series: [52, 54, 58, 56, 64, 69, 73, 79, 84],
      rows: [
        { a: 'PO-7812', b: 'Component tier-1 supplier', pill: 'On schedule' },
        { a: 'SKU-409', b: 'West DC safety stock', pill: 'Reorder triggered' },
        { a: 'PO-7829', b: 'Packaging vendor B', pill: '+2d lead time' },
        { a: 'ASN-1194', b: 'Inbound port clearance', pill: 'In transit' },
      ],
      templates: [
        {
          title: 'Demand forecast',
          lines: [
            ['Forecast accuracy', '92%'],
            ['SKUs modeled', '4,820'],
          ],
        },
        {
          title: 'Supplier scorecards',
          lines: [
            ['On-time rate', '94%'],
            ['At-risk vendors', '3'],
          ],
        },
        {
          title: 'Replenishment',
          lines: [
            ['Auto-POs queued', '31'],
            ['Stockout risk', '5 SKUs'],
          ],
        },
        {
          title: 'Lot traceability',
          lines: [
            ['Active batches', '612'],
            ['Holds', '1'],
          ],
        },
      ],
    },
  },
  {
    slug: 'health-solutions',
    name: 'Health Solutions',
    tone: 'crimson',
    summary: 'Clinical workflow platforms, patient engagement, diagnostics support, and healthcare operations.',
    positioning: 'Secure, human-centered digital health platforms built for clinical clarity and operational care.',
    overview:
      'Health Solutions supports healthcare providers, diagnostic networks, and care teams with patient intake and scheduling, longitudinal care coordination, clinical decision-support tools, and privacy-first hospital operations.',
    audience: [
      'Hospitals, clinics, and healthcare networks',
      'Diagnostic laboratories and imaging centers',
      'Digital health and telehealth providers',
      'Care coordination and clinical operations teams',
    ],
    challenges: [
      'Patient intake, referrals, and follow-ups fragmented across disconnected systems.',
      'Clinicians spending excessive time on administrative documentation and chart lookup.',
      'Diagnostic turnaround and lab reporting delayed by manual handoffs.',
      'Strict privacy, consent, and audit requirements across patient data flows.',
    ],
    groups: [
      {
        title: 'Patient & care coordination',
        blurb: 'Connected patient journeys from intake through follow-up.',
        items: [
          'Digital patient intake, triage, and appointment scheduling',
          'Longitudinal care plans and referral tracking',
          'Patient portals and automated follow-up reminders',
          'Teleconsultation and care-team messaging workflows',
          'Discharge summaries and post-care adherence tracking',
        ],
      },
      {
        title: 'Clinical & diagnostic workflows',
        blurb: 'Streamline lab operations, documentation, and clinician support.',
        items: [
          'Diagnostic lab order, sample, and report workflows',
          'AI-assisted clinical summarization and coding support',
          'Medical imaging and triage prioritization models',
          'Human-in-the-loop clinical decision support tools',
          'EHR / HL7 / FHIR interoperability connectors',
        ],
      },
      {
        title: 'Healthcare operations & privacy',
        blurb: 'Operational visibility backed by strict access controls.',
        items: [
          'Bed, ward, and resource utilization dashboards',
          'Billing, claims, and insurance verification workflows',
          'Consent management and fine-grained role permissions',
          'Encrypted health records and full access audit trails',
          'Operational SLA and turnaround reporting',
        ],
      },
    ],
    workflow: [
      { title: 'Intake', text: 'Capture patient demographics, consent, and symptoms digitally.' },
      { title: 'Triage', text: 'Route appointments, referrals, and diagnostic orders cleanly.' },
      { title: 'Care', text: 'Support clinicians with unified records and governed AI tools.' },
      { title: 'Follow-up', text: 'Deliver lab reports, care instructions, and reminders.' },
      { title: 'Measure', text: 'Monitor turnaround times, outcomes, and operational capacity.' },
    ],
    technology: [
      'HL7 / FHIR APIs',
      'Encrypted PostgreSQL',
      'Role-based access & audit',
      'Clinical NLP & triage models',
      'Accessible patient portals',
    ],
    mock: {
      window: 'Health Solutions',
      title: 'Care & diagnostics coordination',
      meta: 'Outpatient & lab workflows, today',
      stats: [
        { label: 'Appointments', value: '642', note: '94% checked in' },
        { label: 'Lab TAT', value: '2.4 h', note: 'median turnaround' },
        { label: 'Follow-ups', value: '128', note: 'scheduled today' },
      ],
      series: [28, 35, 44, 51, 59, 64, 72, 77, 83],
      rows: [
        { a: 'OPD-Cardiology', b: 'Intake & vitals complete', pill: 'Ready' },
        { a: 'LAB-9921', b: 'Pathology panel review', pill: 'In progress' },
        { a: 'REF-304', b: 'Specialist referral sync', pill: 'Confirmed' },
        { a: 'DIS-118', b: 'Post-care follow-up plan', pill: 'Sent' },
      ],
      templates: [
        {
          title: 'Patient intake',
          lines: [
            ['Pre-registered', '88%'],
            ['Consent verified', '100%'],
          ],
        },
        {
          title: 'Diagnostics queue',
          lines: [
            ['Reports released', '310'],
            ['Urgent flags', '3'],
          ],
        },
        {
          title: 'Care adherence',
          lines: [
            ['Follow-ups kept', '91%'],
            ['Outreach due', '24'],
          ],
        },
        {
          title: 'Audit & access',
          lines: [
            ['Access checks', '100%'],
            ['Anomalies', '0'],
          ],
        },
      ],
    },
  },
  {
    slug: 'media-tech',
    name: 'Media Tech',
    tone: 'plum',
    summary: 'Newspaper research, political research, media intelligence, and publishing workflows.',
    positioning: 'Structured research, intelligence, and publishing tools built for newsrooms, analysts, and media teams.',
    overview:
      'Media Tech brings newspaper research, political research, cross-channel media monitoring, and editorial publishing workflows together so teams can index archives, track narratives, and publish faster with verifiable sources.',
    audience: [
      'Newsrooms, newspapers, and digital publishers',
      'Political research and public-policy analysis teams',
      'Media intelligence and communications agencies',
      'Editorial, archival, and content operations teams',
    ],
    challenges: [
      'Newspaper archives, editions, and clippings scattered across formats without clean indexing.',
      'Political coverage, speeches, policy shifts, and regional narratives tracked manually.',
      'Sudden narrative spikes or coverage gaps spotted late across outlets and regions.',
      'Editorial assets, fact-checks, and multi-channel releases managed in disconnected tools.',
    ],
    groups: [
      {
        title: 'Newspaper & political research',
        blurb: 'Searchable print/digital press archives and structured political intelligence.',
        items: [
          'Newspaper archive indexing, OCR search, and clipping extraction',
          'Political research, constituency & issue tracking, and entity mapping',
          'Manifesto, policy statement, and legislative coverage comparison',
          'Regional and multilingual press monitoring across states and cities',
          'Source-linked research briefs and citation exports',
        ],
      },
      {
        title: 'Media monitoring & intelligence',
        blurb: 'Track coverage volume, sentiment shifts, and emerging stories.',
        items: [
          'Cross-outlet press, broadcast, and feed ingestion',
          'Topic, entity, and narrative trend detection',
          'Share-of-voice and tone/sentiment analysis with source verification',
          'Automated daily digests and alert rules',
          'CSV, JSON, and briefing report exports',
        ],
      },
      {
        title: 'Publishing & content workflows',
        blurb: 'Streamline editorial pipelines, media assets, and distribution.',
        items: [
          'Editorial intake, review, and approval workflows',
          'Digital asset and media library management',
          'Multi-channel web, newsletter, and feed publishing',
          'Version history, attribution, and compliance checks',
          'Audience engagement and readership analytics',
        ],
      },
    ],
    workflow: [
      { title: 'Collect', text: 'Ingest newspapers, feeds, transcripts, and research sources.' },
      { title: 'Index', text: 'Tag entities, regions, topics, and political or policy themes.' },
      { title: 'Analyze', text: 'Compare coverage, spot narrative shifts, and verify citations.' },
      { title: 'Publish', text: 'Move briefs and stories through review to distribution.' },
      { title: 'Archive', text: 'Store searchable records and exports for ongoing research.' },
    ],
    technology: [
      'RSS & feed pipelines',
      'OCR & NLP indexing',
      'PostgreSQL',
      'REST APIs & webhooks',
      'Research & publishing UI',
    ],
    mock: {
      window: 'Media Tech',
      title: 'Press & political research hub',
      meta: 'Indexed editions & policy briefs, last 24 hours',
      stats: [
        { label: 'Articles indexed', value: '4,820', note: 'across 64 papers' },
        { label: 'Political briefs', value: '38', note: '12 regions tracked' },
        { label: 'Source match', value: '98.6%', note: 'verified citations' },
      ],
      series: [24, 32, 38, 45, 53, 61, 68, 76, 85],
      rows: [
        { a: 'PR-401', b: 'Regional newspaper archive batch', pill: 'Indexed' },
        { a: 'POL-218', b: 'Policy & assembly coverage brief', pill: 'Ready' },
        { a: 'MON-109', b: 'Cross-press narrative spike alert', pill: 'Flagged' },
        { a: 'EXP-074', b: 'Research CSV & citation pack', pill: 'Exported' },
      ],
      templates: [
        {
          title: 'Newspaper archive',
          lines: [
            ['Editions scanned', '142'],
            ['Entities tagged', '9.4k'],
          ],
        },
        {
          title: 'Political research',
          lines: [
            ['Active dossiers', '19'],
            ['Updates today', '54'],
          ],
        },
        {
          title: 'Media alerts',
          lines: [
            ['Topics tracked', '28'],
            ['New spikes', '5'],
          ],
        },
        {
          title: 'Editorial queue',
          lines: [
            ['In review', '11'],
            ['Scheduled', '16'],
          ],
        },
      ],
    },
  },
]

export function getService(slug) {
  return services.find((s) => s.slug === slug)
}

export const principles = [
  'AI-led and agentic thinking grounded in real-world use cases.',
  'Reliable software engineering and scalable architecture.',
  'Industry-specific understanding rather than one-size-fits-all solutions.',
  'Clear, useful user experiences.',
  'Responsible development, security, and human oversight.',
]

export const process = [
  { title: 'Discover', text: 'Understand the organization, problem, users, data, and requirements.' },
  { title: 'Design', text: 'Define architecture, model or agentic workflow approach, integrations, and user experience.' },
  { title: 'Develop', text: 'Build the required software, models, autonomous agents, integrations, and interfaces.' },
  { title: 'Deploy', text: 'Integrate solutions into the intended operating environment with guardrails.' },
  { title: 'Optimize', text: 'Monitor quality, improve performance, and scale responsibly.' },
]

export const stack = [
  { layer: 'Frontend', items: ['React', 'JavaScript', 'Tailwind CSS'] },
  { layer: 'Backend', items: ['Python FastAPI', 'Node.js'] },
  { layer: 'Database', items: ['PostgreSQL', 'MongoDB'] },
  { layer: 'AI / ML', items: ['Python', 'PyTorch', 'Scikit-learn', 'Model APIs'] },
  { layer: 'Agentic & Generative AI', items: ['Autonomous Agents', 'Multi-Agent Workflows', 'LLMs', 'Embeddings & RAG'] },
  { layer: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud'] },
  { layer: 'Integration', items: ['REST APIs', 'Webhooks', 'WebSockets', 'Tool Calling'] },
  { layer: 'Data engineering', items: ['ETL / ELT pipelines', 'Data validation', 'Monitoring'] },
]

export const stackDetails = {
  React: {
    layer: 'Frontend',
    tagline: 'Component-driven user interfaces for complex operational platforms.',
    summary:
      'React powers Sofsure’s interactive dashboards, role-based portals, and multi-step workflows with predictable state management and fast client-side navigation.',
    useCases: [
      'Modular admin consoles for EdTech CRM/ERP and Logistics control towers',
      'Real-time status views, filterable research hubs, and approval queues',
      'Accessible, keyboard-friendly component systems built for daily operators',
    ],
    relatedServices: ['EdTech', 'Media Tech', 'Supply Chain'],
  },
  JavaScript: {
    layer: 'Frontend',
    tagline: 'Interactive client-side logic, routing, and state behavior for modern web apps.',
    summary:
      'JavaScript drives dynamic UI interactions, client-side routing, modal dialogs, and asynchronous API communication across Sofsure’s React and Vite web applications.',
    useCases: [
      'Interactive UI state, scroll-linked transitions, and accessible modals in React + Vite',
      'Client-side API calls, form handling, and real-time status updates',
      'Rapid iteration across frontend components and full-stack web workflows',
    ],
    relatedServices: ['EdTech', 'Governance', 'Media Tech'],
  },
  'Tailwind CSS': {
    layer: 'Frontend',
    tagline: 'Utility-first styling for consistent, responsive design systems.',
    summary:
      'Tailwind CSS enforces cohesive spacing, typography, and contrast tokens across desktop control rooms and mobile field interfaces without bloated stylesheets.',
    useCases: [
      'Responsive layouts that adapt cleanly from wide dashboards to mobile devices',
      'Consistent card, badge, and form primitives across all Sofsure products',
      'Accessible focus states and reduced-motion support out of the box',
    ],
    relatedServices: ['Governance', 'EdTech', 'Health Solutions'],
  },
  'Python FastAPI': {
    layer: 'Backend',
    tagline: 'High-throughput async APIs tightly integrated with Python AI pipelines.',
    summary:
      'FastAPI serves as our primary backend framework when applications need low-latency REST endpoints alongside machine learning models, RAG retrieval, and agent orchestration.',
    useCases: [
      'Automatic OpenAPI schema validation and typed request/response contracts',
      'Direct integration with PyTorch, Scikit-learn, and LLM tool-calling workers',
      'High-concurrency async endpoints for intake, careers, and operational workflows',
    ],
    relatedServices: ['AI Model', 'Health Solutions', 'Financial Solutions'],
  },
  'Node.js': {
    layer: 'Backend',
    tagline: 'Event-driven backend services for real-time feeds and integrations.',
    summary:
      'Node.js handles I/O-heavy services, scheduled feed polling, webhook ingestion, and real-time operational updates across connected enterprise systems.',
    useCases: [
      'Automated RSS/press feed aggregation and scheduled archival pipelines',
      'Webhook listeners and event dispatchers for logistics and commerce',
      'Lightweight API gateways and third-party service connectors',
    ],
    relatedServices: ['Media Tech', 'Logistics', 'Governance'],
  },
  PostgreSQL: {
    layer: 'Database',
    tagline: 'ACID-compliant relational storage for structured business and audit records.',
    summary:
      'PostgreSQL anchors systems where transactional integrity, complex queries, and strict audit trails are non-negotiable—from student ledgers to clinical and financial records.',
    useCases: [
      'Multi-entity financial ledgers, reconciliation logs, and maker-checker history',
      'Relational student, fee, attendance, and staff records in EdTech ERP',
      'Indexed press archives, metadata filtering, and vector similarity search',
    ],
    relatedServices: ['Financial Solutions', 'EdTech', 'Health Solutions'],
  },
  MongoDB: {
    layer: 'Database',
    tagline: 'Flexible document storage for evolving schemas and unstructured payloads.',
    summary:
      'MongoDB stores heterogeneous records, dynamic form submissions, and semi-structured ingestion payloads where schemas vary across sources.',
    useCases: [
      'Multi-source news clippings, JSON archives, and raw feed snapshots',
      'Configurable intake forms and custom tenant metadata fields',
      'Rapid prototyping of document-centric full-stack applications',
    ],
    relatedServices: ['Media Tech', 'Governance', 'Supply Chain'],
  },
  Python: {
    layer: 'AI / ML',
    tagline: 'Core language for data science, model training, and backend AI services.',
    summary:
      'Python unifies our data preparation, experimentation, evaluation scripts, and production inference APIs in a single ecosystem.',
    useCases: [
      'Feature engineering, statistical validation, and error-analysis pipelines',
      'OCR post-processing, entity extraction, and multilingual text normalization',
      'Shared libraries across training notebooks and FastAPI inference endpoints',
    ],
    relatedServices: ['AI Model', 'Media Tech', 'Supply Chain'],
  },
  PyTorch: {
    layer: 'AI / ML',
    tagline: 'Deep learning framework for custom neural models and fine-tuning.',
    summary:
      'PyTorch supports custom model architectures, domain-specific fine-tuning, and representation learning when off-the-shelf models fall short.',
    useCases: [
      'Custom NLP classifiers and domain-adapted text encoders',
      'Medical triage prioritization and specialized vision/document models',
      'Reproducible training runs with held-out validation benchmarks',
    ],
    relatedServices: ['AI Model', 'Health Solutions'],
  },
  'Scikit-learn': {
    layer: 'AI / ML',
    tagline: 'Fast, interpretable tabular ML for forecasting and anomaly scoring.',
    summary:
      'Scikit-learn delivers transparent, low-latency baselines and production models for structured tabular data where explainability matters.',
    useCases: [
      'Demand forecasting and safety-stock estimation across supply networks',
      'Transaction anomaly detection and credit risk scoring with clear feature weights',
      'Rapid feasibility benchmarks before scaling to heavier architectures',
    ],
    relatedServices: ['Supply Chain', 'Financial Solutions', 'Logistics'],
  },
  'Model APIs': {
    layer: 'AI / ML',
    tagline: 'Versioned, governed inference endpoints with fallback and latency budgets.',
    summary:
      'Model APIs decouple AI capabilities from application code, enforcing strict input/output contracts, rate limits, and graceful fallbacks.',
    useCases: [
      'Zero-downtime model version rollouts and shadow evaluation',
      'Unified gateway across hosted foundation models and self-hosted weights',
      'Token, latency, and confidence tracking per request',
    ],
    relatedServices: ['AI Model', 'EdTech', 'Governance'],
  },
  'Autonomous Agents': {
    layer: 'Agentic & Generative AI',
    tagline: 'Goal-directed systems that plan steps, verify context, and execute safely.',
    summary:
      'Autonomous agents break complex operational requests into verifiable sub-tasks, gathering context from approved tools while pausing at human approval gates for sensitive actions.',
    useCases: [
      'Support and grievance triage agents that classify, look up records, and draft responses',
      'Research assistants that compile source-cited briefs from indexed archives',
      'Scoped sandbox permissions with full step-by-step trace logs',
    ],
    relatedServices: ['AI Model', 'Governance', 'Media Tech'],
  },
  'Multi-Agent Workflows': {
    layer: 'Agentic & Generative AI',
    tagline: 'Specialized agents collaborating with clear role boundaries and handoffs.',
    summary:
      'Multi-agent workflows split retrieval, verification, drafting, and policy checking across dedicated agents so no single prompt carries unchecked responsibility.',
    useCases: [
      'Planner, researcher, and verifier pipelines for policy and press analysis',
      'Exception-handling workflows across procurement, dispatch, and finance',
      'Deterministic state machines governing agent-to-agent handoffs',
    ],
    relatedServices: ['AI Model', 'Supply Chain', 'Financial Solutions'],
  },
  LLMs: {
    layer: 'Agentic & Generative AI',
    tagline: 'Language models applied with structured outputs and evaluation guardrails.',
    summary:
      'Large language models power summarization, structured extraction, and multilingual assistance—constrained by JSON schemas and grounded in verified records.',
    useCases: [
      'Clinical note summarization and structured coding suggestions for review',
      'Multilingual citizen query understanding and civic service routing',
      'Automated extraction from invoices, KYC documents, and press clippings',
    ],
    relatedServices: ['AI Model', 'Health Solutions', 'Governance'],
  },
  'Embeddings & RAG': {
    layer: 'Agentic & Generative AI',
    tagline: 'Semantic retrieval that grounds AI responses in verifiable internal sources.',
    summary:
      'Embeddings and Retrieval-Augmented Generation index institutional documents, policies, and archives so answers cite exact source passages rather than guessing.',
    useCases: [
      'Searchable newspaper and legislative archives with source-linked citations',
      'Internal SOP and policy lookup for operations and support teams',
      'Hybrid keyword + vector retrieval for high-precision recall',
    ],
    relatedServices: ['Media Tech', 'AI Model', 'EdTech'],
  },
  AWS: {
    layer: 'Cloud',
    tagline: 'Managed compute, storage, and networking for scalable production workloads.',
    summary:
      'AWS provides isolated VPC environments, managed PostgreSQL instances, object storage, and container orchestration for enterprise deployments.',
    useCases: [
      'Isolated client environments with IAM least-privilege policies',
      'Automated backups, encrypted storage, and multi-AZ availability',
      'Containerized FastAPI and Node.js service deployments',
    ],
    relatedServices: ['Financial Solutions', 'Supply Chain', 'Logistics'],
  },
  Azure: {
    layer: 'Cloud',
    tagline: 'Enterprise cloud infrastructure aligned with institutional compliance needs.',
    summary:
      'Azure supports organizations operating within Microsoft enterprise ecosystems, identity directories, and regional data-residency requirements.',
    useCases: [
      'SSO integration with institutional and enterprise identity providers',
      'Managed relational databases and private network endpoints',
      'Compliant hosting for healthcare and public-sector workloads',
    ],
    relatedServices: ['Health Solutions', 'Governance', 'EdTech'],
  },
  'Google Cloud': {
    layer: 'Cloud',
    tagline: 'Cloud runtime and data infrastructure for AI and analytics workloads.',
    summary:
      'Google Cloud supports containerized web services, scheduled data pipelines, and scalable analytics across modern cloud-native stacks.',
    useCases: [
      'Serverless container execution for variable traffic workloads',
      'Analytics warehouses and scheduled ETL job orchestration',
      'Fast global edge delivery for public-facing web platforms',
    ],
    relatedServices: ['AI Model', 'Media Tech', 'EdTech'],
  },
  'REST APIs': {
    layer: 'Integration',
    tagline: 'Clean, versioned HTTP interfaces connecting internal and external systems.',
    summary:
      'REST APIs expose predictable resource endpoints with token authentication, role permissions, and clear error codes so existing ERPs and portals connect cleanly.',
    useCases: [
      'Integrating admissions CRM with institutional fee and LMS platforms',
      'Connecting supplier portals and warehouse systems to central control towers',
      'Documented API contracts for partner and mobile clients',
    ],
    relatedServices: ['EdTech', 'Supply Chain', 'Governance'],
  },
  Webhooks: {
    layer: 'Integration',
    tagline: 'Event-driven push notifications across payment, logistics, and CRM tools.',
    summary:
      'Webhooks eliminate polling delays by notifying downstream services the moment a payment settles, a shipment updates, or a form is submitted.',
    useCases: [
      'Instant payment gateway settlement triggers for ledger reconciliation',
      'Real-time exception alerts when a consignment misses a checkpoint',
      'Signature verification and idempotent retry handling',
    ],
    relatedServices: ['Financial Solutions', 'Logistics', 'EdTech'],
  },
  WebSockets: {
    layer: 'Integration',
    tagline: 'Bi-directional live channels for tracking boards and collaborative views.',
    summary:
      'WebSockets keep operational dashboards and live tracking views synchronized without manual page refreshes.',
    useCases: [
      'Live fleet and consignment status boards in logistics operations',
      'Streaming agent execution steps and progress states to operators',
      'Instant queue updates for dispatch and service desks',
    ],
    relatedServices: ['Logistics', 'AI Model', 'Health Solutions'],
  },
  'Tool Calling': {
    layer: 'Integration',
    tagline: 'Typed function interfaces letting AI agents query and act safely.',
    summary:
      'Tool calling binds LLM agents to strictly typed, permission-checked backend functions rather than unrestricted database or shell access.',
    useCases: [
      'Read-only lookup tools for tickets, orders, and archived articles',
      'Write actions gated behind human confirmation before execution',
      'Full audit logging of every tool argument and response payload',
    ],
    relatedServices: ['AI Model', 'Financial Solutions', 'Governance'],
  },
  'ETL / ELT pipelines': {
    layer: 'Data engineering',
    tagline: 'Automated ingestion, cleaning, and transformation across fragmented sources.',
    summary:
      'ETL/ELT pipelines pull records from spreadsheets, RSS feeds, ERPs, and operational databases into clean, analysis-ready tables.',
    useCases: [
      'Scheduled multi-source press ingestion and deduplication pipelines',
      'Normalizing multi-vendor inventory and shipment feeds',
      'Incremental loads with idempotent retries and lineage tracking',
    ],
    relatedServices: ['Media Tech', 'Supply Chain', 'Financial Solutions'],
  },
  'Data validation': {
    layer: 'Data engineering',
    tagline: 'Schema, completeness, and anomaly checks before data enters downstream systems.',
    summary:
      'Data validation catches malformed records, missing fields, and silent schema drift at ingestion time before they corrupt reports or models.',
    useCases: [
      'Strict schema checks on financial batches and clinical intake payloads',
      'Quarantining anomalous rows for operator review without halting pipelines',
      'Pre-training dataset quality gates for AI models',
    ],
    relatedServices: ['Financial Solutions', 'Health Solutions', 'AI Model'],
  },
  Monitoring: {
    layer: 'Data engineering',
    tagline: 'Continuous visibility into system health, pipeline freshness, and model drift.',
    summary:
      'Monitoring tracks API latency, pipeline completion, data freshness, and AI evaluation metrics so teams catch degradation before users feel it.',
    useCases: [
      'Alerting on stale feed ingestion, failed jobs, or rising error rates',
      'Tracking AI drift, tool-call validity, and human-override frequency',
      'Structured audit logs for operational and compliance reviews',
    ],
    relatedServices: ['AI Model', 'Logistics', 'Financial Solutions'],
  },
}

export const architecture = [
  { layer: 'Public website', text: 'Responsive frontend, navigation, service pages, content, and lead capture.' },
  { layer: 'CMS', text: 'Insights, articles, careers, case studies, and editable marketing content.' },
  { layer: 'Backend API', text: 'Forms, authentication, integrations, and business logic.' },
  {
    layer: 'Product / AI & Agent layer',
    text: 'EdTech CRM and ERP, Governance, AI models and autonomous agents, Logistics, Financial, Supply Chain, Health, and Media Tech systems.',
  },
  { layer: 'Security and operations', text: 'Identity, permissions, agent guardrails, logging, monitoring, backups, and governance.' },
]

export const reasons = [
  { title: 'AI-first, engineering-led', text: 'Models, agents, and software are designed together, by the same team.' },
  { title: 'Defined service architecture', text: 'Eight clear industry and AI areas, each with depth, rather than an unrelated list.' },
  { title: 'Industry and operational context', text: 'Solutions start from how the work actually happens.' },
  { title: 'Customizable and scalable', text: 'Built to fit today and extend as requirements grow.' },
  { title: 'Integrates with existing systems', text: 'Connects to the tools and data you already rely on.' },
  { title: 'Useful, measurable outcomes', text: 'Success is defined up front and reviewed honestly.' },
]

export const insightTopics = [
  { service: 'ai-model', title: 'Designing governed agentic AI workflows with human-in-the-loop controls' },
  { service: 'ai-model', title: 'Evaluation before deployment: a practical model and agent lifecycle' },
  { service: 'media-tech', title: 'Structuring newspaper archives and political research with verifiable sources' },
  { service: 'financial-solutions', title: 'Automating ledger reconciliation without losing auditability' },
  { service: 'supply-chain', title: 'Connecting demand forecasting to supplier lead-time visibility' },
  { service: 'health-solutions', title: 'Privacy-first clinical workflows and interoperable patient intake' },
  { service: 'edtech', title: 'Why CRM and ERP belong in one education platform' },
  { service: 'governance', title: 'Designing grievance workflows people can trust' },
  { service: 'logistics', title: 'From tracking to visibility in logistics operations' },
]

export const roleAreas = [
  {
    title: 'AI / ML & agentic engineering',
    status: 'Internship · 3–6 months',
    stipend: '₹10,000 / month',
    duration: '3–6 months',
    location: 'Panchkula (On-site / Hybrid)',
    overview:
      'Build, evaluate, and deploy predictive models, RAG pipelines, and tool-calling multi-agent workflows with human-in-the-loop guardrails.',
    requirements: [
      'Strong Python fundamentals and experience with PyTorch, Scikit-learn, or LLM orchestration frameworks.',
      'Understanding of embeddings, vector retrieval (RAG), prompt evaluation, and structured tool calling.',
      'Familiarity with REST APIs (FastAPI) and basic SQL/NoSQL data stores.',
      'Ability to benchmark accuracy, latency, and failure modes systematically.',
    ],
  },
  {
    title: 'Software development',
    status: 'Internship · 3–6 months',
    stipend: '₹10,000 / month',
    duration: '3–6 months',
    location: 'Panchkula (On-site / Hybrid)',
    overview:
      'Design and ship reliable backend services, APIs, data pipelines, and core application logic across Sofsure platforms.',
    requirements: [
      'Solid grasp of data structures, algorithms, and clean modular code in Python, Node.js, or TypeScript.',
      'Experience designing REST APIs, authentication/RBAC, and relational or document schemas (PostgreSQL, MongoDB).',
      'Comfort with Git workflows, debugging, automated testing, and writing maintainable documentation.',
      'Focus on reliability, edge-case handling, and clear system boundaries.',
    ],
  },
  {
    title: 'Full stack development',
    status: 'Internship · 3–6 months',
    stipend: '₹10,000 / month',
    duration: '3–6 months',
    location: 'Panchkula (On-site / Hybrid)',
    overview:
      'Build end-to-end web applications from responsive React interfaces to FastAPI/Node.js backends and database integrations.',
    requirements: [
      'Hands-on experience with React, modern JavaScript/TypeScript, and Tailwind CSS.',
      'Ability to build and integrate RESTful APIs using Node.js/Express or Python FastAPI with PostgreSQL/MongoDB.',
      'Attention to responsive layouts, accessibility, state management, and fast page performance.',
      'Portfolio or GitHub projects demonstrating full-stack architecture and deployment.',
    ],
  },
  {
    title: 'UI / UX design',
    status: 'Internship · 3–6 months',
    stipend: '₹10,000 / month',
    duration: '3–6 months',
    location: 'Panchkula (On-site / Hybrid)',
    overview:
      'Craft clear, accessible interfaces, component systems, and multi-step operational workflows for AI and enterprise products.',
    requirements: [
      'Strong command of Figma, typography, spacing systems, and interactive prototyping.',
      'Ability to turn complex operational or AI workflows into clean, low-friction user journeys.',
      'Understanding of responsive web patterns, WCAG contrast standards, and developer handoff.',
      'Portfolio showcasing real product interfaces, wireframes, or design systems.',
    ],
  },
  {
    title: 'Business analysis',
    status: 'Internship · 3–6 months',
    stipend: '₹10,000 / month',
    duration: '3–6 months',
    location: 'Panchkula (On-site / Hybrid)',
    overview:
      'Translate stakeholder requirements into clear product specifications, process flows, and measurable delivery milestones.',
    requirements: [
      'Strong analytical, structured writing, and stakeholder communication skills.',
      'Ability to map operational workflows, write user stories, and define acceptance criteria.',
      'Comfort working with spreadsheets, basic SQL/data analysis, and product documentation tools.',
      'Curiosity about enterprise software, EdTech, Civic Tech, and applied AI use cases.',
    ],
  },
]

export const faqs = [
  {
    q: 'What does Sofsure do?',
    a: 'Sofsure is an AI-first technology company. We build intelligent models, agentic AI workflows, enterprise platforms, and connected digital solutions across eight services: EdTech, Governance, AI Model, Logistics, Financial Solutions, Supply Chain, Health Solutions, and Media Tech.',
  },
  {
    q: 'What is included under Media Tech?',
    a: 'Media Tech covers newspaper research and political research alongside media monitoring, intelligence, and editorial publishing workflows—helping teams index press archives, track political and policy coverage, and manage content pipelines.',
  },
  {
    q: 'Do you build Agentic AI and autonomous agents?',
    a: 'Yes. Under our AI Model service, we design and deploy goal-directed AI agents, multi-agent orchestration, RAG knowledge pipelines, and tool-calling workflows with strict permission guardrails, trace logging, and human-in-the-loop approval gates.',
  },
  {
    q: 'Are CRM and ERP separate services?',
    a: 'No. CRM and ERP solutions are part of EdTech. They are presented together because the relationship side and the operational side of an institution work best from the same record.',
  },
  {
    q: 'What sits under Governance?',
    a: 'Governance covers three subdomains: Rural Development, Civic Tech, and E-commerce. Each has its own capabilities and use cases inside the Governance service.',
  },
  {
    q: 'Do you build custom solutions or provide products?',
    a: 'Both are part of how we work: custom AI, agents, and software, reusable enterprise platforms, and technology applied to defined industry problems. The right model is agreed for each engagement.',
  },
  {
    q: 'How do you approach security, privacy, and AI safety?',
    a: 'Product systems use secured backend services, authentication, role-based permissions, audit logging, and controlled data access. For AI models and agents, we enforce tool sandboxing, documented evaluations, and human oversight in the loop.',
  },
]

export const insightDetails = {
  'Designing governed agentic AI workflows with human-in-the-loop controls': {
    readTime: '6 min outline',
    summary:
      'How to structure multi-step AI agents with scoped tool permissions, deterministic state handoffs, and explicit human approval gates before high-impact actions execute.',
    takeaways: [
      'Separating read/retrieval steps from write or external state-changing actions.',
      'Designing clear approval payloads so reviewers have full context without bottlenecking routine work.',
      'Logging every agent step, tool call, and override for auditability.',
    ],
  },
  'Evaluation before deployment: a practical model and agent lifecycle': {
    readTime: '5 min outline',
    summary:
      'A pragmatic approach to testing models and agents against realistic edge cases, failure modes, and latency/cost budgets before moving to production.',
    takeaways: [
      'Building task-specific evaluation sets that mirror real operational inputs and exceptions.',
      'Measuring tool-call validity, grounding accuracy, and fallback behavior—not just single-metric scores.',
      'Setting release gates and post-deployment drift/error monitoring.',
    ],
  },
  'Structuring newspaper archives and political research with verifiable sources': {
    readTime: '5 min outline',
    summary:
      'Turning press clippings, editions, and regional coverage into searchable, entity-linked research records where every claim traces back to a verifiable source.',
    takeaways: [
      'Normalizing OCR text, publication dates, editions, and regional metadata.',
      'Linking entities, constituencies, policies, and narratives across outlets.',
      'Preserving exact source citations for exportable briefs and reports.',
    ],
  },
  'Automating ledger reconciliation without losing auditability': {
    readTime: '6 min outline',
    summary:
      'Matching settlements, invoices, and bank feeds automatically while isolating exceptions and preserving immutable audit trails for finance and compliance teams.',
    takeaways: [
      'Deterministic matching rules paired with tolerance thresholds and variance flags.',
      'Maker-checker approval flows for manual adjustments and exception resolution.',
      'Immutable change logs and clear cash/receivables visibility.',
    ],
  },
  'Connecting demand forecasting to supplier lead-time visibility': {
    readTime: '5 min outline',
    summary:
      'Linking demand signals and safety-stock rules with supplier lead times and open purchase orders so replenishment happens before stockouts hit.',
    takeaways: [
      'Why static reorder points fail when supplier lead times drift.',
      'Surfacing PO delays, safety-stock pressure, and allocation trade-offs early.',
      'Aligning planning forecasts with procurement and warehouse execution.',
    ],
  },
  'Privacy-first clinical workflows and interoperable patient intake': {
    readTime: '6 min outline',
    summary:
      'Designing patient intake, appointment, and diagnostic workflows around consent, role-based access, auditability, and healthcare data standards.',
    takeaways: [
      'Capturing consent and structured intake data cleanly before care handoffs.',
      'Enforcing least-privilege access, encryption, and full access audit trails.',
      'Connecting intake, diagnostics, and follow-up loops without fragmented silos.',
    ],
  },
  'Why CRM and ERP belong in one education platform': {
    readTime: '4 min outline',
    summary:
      'Eliminating duplicate data entry and disconnected reporting by connecting admissions and learner engagement with institutional ERP operations.',
    takeaways: [
      'Carrying a single learner record from initial enquiry through enrolment and active study.',
      'Aligning admissions communication with fees, attendance, timetables, and records.',
      'Giving leadership a unified operational view across teams.',
    ],
  },
  'Designing grievance workflows people can trust': {
    readTime: '5 min outline',
    summary:
      'Building citizen and service-request workflows with clear routing, transparent status tracking, and accessible channels.',
    takeaways: [
      'Reducing friction at intake, including local-language and mobile-friendly access.',
      'Routing cases to accountable owners with visible progress stages.',
      'Tracking resolution times and recurring issues across wards or programs.',
    ],
  },
  'From tracking to visibility in logistics operations': {
    readTime: '5 min outline',
    summary:
      'Moving beyond static GPS or status pings to proactive exception alerts across fleet, dispatch, and warehouse handoffs.',
    takeaways: [
      'Detecting schedule slippages early rather than discovering delays at delivery.',
      'Connecting route plans, dispatch boards, and exception queues.',
      'Giving teams actionable alerts without alert fatigue.',
    ],
  },
}