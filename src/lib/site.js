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
  { label: 'Projects', href: '/projects' },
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
  { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
  { layer: 'Backend', items: ['Python FastAPI', 'Node.js'] },
  { layer: 'Database', items: ['PostgreSQL', 'MongoDB'] },
  { layer: 'AI / ML', items: ['Python', 'PyTorch', 'Scikit-learn', 'Model APIs'] },
  { layer: 'Agentic & Generative AI', items: ['Autonomous Agents', 'Multi-Agent Workflows', 'LLMs', 'Embeddings & RAG'] },
  { layer: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud'] },
  { layer: 'Integration', items: ['REST APIs', 'Webhooks', 'WebSockets', 'Tool Calling'] },
  { layer: 'Data engineering', items: ['ETL / ELT pipelines', 'Data validation', 'Monitoring'] },
]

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

export const projects = [
  {
    service: 'edtech',
    status: 'Concept demonstration',
    title: 'One student record from enquiry to enrolment',
    problem: 'Admissions teams re-enter the same learner details across enquiry, application, and fee systems.',
    approach: 'A CRM and ERP flow that creates the record once and carries it through each stage.',
  },
  {
    service: 'ai-model',
    status: 'Concept demonstration',
    title: 'Multi-agent triage with human-in-the-loop approval gates',
    problem: 'Support and operations teams spend hours routing tickets and looking up records across disconnected tools.',
    approach: 'Tool-calling agents grounded in internal docs that draft actions and pause at approval gates before execution.',
  },
  {
    service: 'financial-solutions',
    status: 'Concept demonstration',
    title: 'Automated daily settlement reconciliation with anomaly alerts',
    problem: 'Finance teams spend days matching payment gateway payouts against internal ledger entries.',
    approach: 'An ingestion and matching pipeline that reconciles settlements automatically and isolates variances for review.',
  },
  {
    service: 'supply-chain',
    status: 'Concept demonstration',
    title: 'Demand-driven replenishment across multi-tier suppliers',
    problem: 'Warehouse stockouts occur when procurement orders lag behind regional demand shifts.',
    approach: 'Forecasting models linked to supplier lead-time tracking that trigger replenishment recommendations early.',
  },
  {
    service: 'health-solutions',
    status: 'Concept demonstration',
    title: 'Connected patient intake and diagnostic report routing',
    problem: 'Outpatient intake forms and lab reports sit in separate silos, slowing clinical follow-ups.',
    approach: 'A consent-first intake and lab workflow that routes verified results directly to the care team.',
  },
  {
    service: 'media-tech',
    status: 'Concept demonstration',
    title: 'Searchable newspaper & political coverage intelligence',
    problem: 'Research teams spend hours digging through press clippings and regional coverage to track policy and political issues.',
    approach: 'Structured press indexing and topic/entity grouping with source citations and exportable research summaries.',
  },
  {
    service: 'governance',
    status: 'Concept demonstration',
    title: 'Grievances with a visible status',
    problem: 'Citizens raise an issue and have no way to see who owns it or when it will be resolved.',
    approach: 'An intake, routing, and resolution workflow with status shared between citizen and department.',
  },
  {
    service: 'logistics',
    status: 'Concept demonstration',
    title: 'Exceptions surfaced before the customer calls',
    problem: 'Delays are discovered at delivery time, when it is too late to act.',
    approach: 'Live consignment tracking with alerts routed to dispatch as soon as a shipment slips.',
  },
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
  'AI / ML & agentic engineering',
  'Software development',
  'Data engineering',
  'Product research & political/media analysis',
  'UI / UX design',
  'Business analysis',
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