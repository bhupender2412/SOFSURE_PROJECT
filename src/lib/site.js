export const toneImage = {
  blue: '/textures/blue.png',
  green: '/textures/green.png',
  teal: '/textures/teal.png',
  copper: '/textures/copper.png',
}

export const toneText = {
  blue: 'text-blue',
  green: 'text-green',
  teal: 'text-teal',
  copper: 'text-copper',
}

export const toneBg = {
  blue: 'bg-blue',
  green: 'bg-green',
  teal: 'bg-teal',
  copper: 'bg-copper',
}

export const tones = ['blue', 'green', 'teal', 'copper']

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
    summary: 'AI model development and applied AI capabilities.',
    positioning: 'Designing and developing AI models that turn data into useful intelligence.',
    overview:
      'AI Model is a standalone service covering the full model lifecycle: from defining the problem and preparing data, through training and evaluation, to deployment, integration, and ongoing improvement.',
    audience: [
      'Businesses seeking AI model capabilities',
      'Institutions with data they want to put to work',
      'Product teams integrating applied AI',
      'Operations teams exploring prediction and automation',
    ],
    challenges: [
      'Unclear whether a problem is a good fit for a model.',
      'Data that is incomplete, inconsistent, or not ready for training.',
      'Models that perform in experiments but are hard to deploy.',
      'No plan for monitoring quality after release.',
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
        title: 'Model families',
        blurb: 'Application areas, selected to fit the problem.',
        items: [
          'Classification and prediction',
          'Forecasting and regression',
          'Computer vision and image understanding',
          'Natural language processing',
          'Recommendation and ranking',
          'Anomaly detection and pattern recognition',
        ],
      },
      {
        title: 'Responsible delivery',
        blurb: 'Evidence, documentation, and human oversight.',
        items: [
          'Validation, performance testing, and error analysis',
          'Documented evaluation methods',
          'Responsible-use considerations',
          'Human oversight in the loop',
          'Clear limits on what a model can claim',
        ],
      },
    ],
    workflow: [
      { title: 'Define', text: 'Frame the problem and assess feasibility.' },
      { title: 'Prepare', text: 'Clean data and engineer useful features.' },
      { title: 'Train', text: 'Experiment, train, and fine-tune where appropriate.' },
      { title: 'Evaluate', text: 'Validate performance and analyse errors.' },
      { title: 'Deploy', text: 'Integrate through APIs, then monitor and improve.' },
    ],
    technology: ['Python', 'PyTorch', 'Scikit-learn', 'Model APIs', 'Embeddings and RAG where relevant'],
    mock: {
      window: 'AI Model',
      title: 'Evaluation run',
      meta: 'Classifier v3, held-out validation set',
      stats: [
        { label: 'Samples', value: '12,400', note: 'validation split' },
        { label: 'Epochs', value: '24', note: 'early stop at 19' },
        { label: 'Checks', value: '6 of 7', note: '1 needs review' },
      ],
      series: [14, 30, 43, 52, 60, 66, 70, 73, 75],
      rows: [
        { a: 'Data validation', b: 'Schema and drift', pill: 'Passed' },
        { a: 'Error analysis', b: 'Per-class review', pill: 'Passed' },
        { a: 'Bias review', b: 'Segment metrics', pill: 'In review' },
        { a: 'API contract', b: 'Latency budget', pill: 'Passed' },
      ],
      templates: [
        {
          title: 'Data preparation',
          lines: [
            ['Rows cleaned', '98%'],
            ['Features', '42'],
          ],
        },
        {
          title: 'Experiment log',
          lines: [
            ['Runs', '31'],
            ['Best run', '#27'],
          ],
        },
        {
          title: 'Deployment',
          lines: [
            ['Version', 'v3'],
            ['Endpoint', 'Staging'],
          ],
        },
        {
          title: 'Monitoring',
          lines: [
            ['Drift', 'Stable'],
            ['Alerts', '0'],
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
]

export function getService(slug) {
  return services.find((s) => s.slug === slug)
}

export const principles = [
  'AI-led thinking grounded in real-world use cases.',
  'Reliable software engineering and scalable architecture.',
  'Industry-specific understanding rather than one-size-fits-all solutions.',
  'Clear, useful user experiences.',
  'Responsible development, security, and human oversight.',
]

export const process = [
  { title: 'Discover', text: 'Understand the organization, problem, users, data, and requirements.' },
  { title: 'Design', text: 'Define architecture, model or platform approach, workflows, and user experience.' },
  { title: 'Develop', text: 'Build the required software, models, integrations, and interfaces.' },
  { title: 'Deploy', text: 'Integrate solutions into the intended operating environment.' },
  { title: 'Optimize', text: 'Monitor quality, improve performance, and scale responsibly.' },
]

export const stack = [
  { layer: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
  { layer: 'Backend', items: ['Python FastAPI', 'Node.js'] },
  { layer: 'Database', items: ['PostgreSQL', 'MongoDB'] },
  { layer: 'AI / ML', items: ['Python', 'PyTorch', 'Scikit-learn', 'Model APIs'] },
  { layer: 'Generative AI', items: ['LLMs', 'Embeddings', 'RAG'] },
  { layer: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud'] },
  { layer: 'Integration', items: ['REST APIs', 'Webhooks', 'WebSockets'] },
  { layer: 'Data engineering', items: ['ETL / ELT pipelines', 'Data validation', 'Monitoring'] },
]

export const architecture = [
  { layer: 'Public website', text: 'Responsive frontend, navigation, service pages, content, and lead capture.' },
  { layer: 'CMS', text: 'Insights, articles, careers, case studies, and editable marketing content.' },
  { layer: 'Backend API', text: 'Forms, authentication, integrations, and business logic.' },
  {
    layer: 'Product / AI layer',
    text: 'EdTech CRM and ERP applications, Governance solutions, AI model services, and Logistics systems.',
  },
  { layer: 'Security and operations', text: 'Identity, permissions, logging, monitoring, backups, and governance.' },
]

export const reasons = [
  { title: 'AI-first, engineering-led', text: 'Models and software are designed together, by the same team.' },
  { title: 'Defined service architecture', text: 'Four clear areas, each with depth, rather than an unrelated list.' },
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
    service: 'governance',
    status: 'Concept demonstration',
    title: 'Grievances with a visible status',
    problem: 'Citizens raise an issue and have no way to see who owns it or when it will be resolved.',
    approach: 'An intake, routing, and resolution workflow with status shared between citizen and department.',
  },
  {
    service: 'ai-model',
    status: 'Concept demonstration',
    title: 'An evaluation-first model pipeline',
    problem: 'Models reach production without a documented view of where they fail.',
    approach: 'A lifecycle where validation, error analysis, and review gates come before deployment.',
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
  { service: 'edtech', title: 'Why CRM and ERP belong in one education platform' },
  { service: 'governance', title: 'Designing grievance workflows people can trust' },
  { service: 'governance', title: 'Local-language access in rural digital services' },
  { service: 'ai-model', title: 'Evaluation before deployment: a practical model lifecycle' },
  { service: 'ai-model', title: 'When a problem is, and is not, a good fit for a model' },
  { service: 'logistics', title: 'From tracking to visibility in logistics operations' },
]

export const roleAreas = [
  'AI / ML engineering',
  'Software development',
  'Data engineering',
  'Product research',
  'UI / UX design',
  'Business analysis',
]

export const faqs = [
  {
    q: 'What does Sofsure do?',
    a: 'Sofsure is an AI-first technology company. We build intelligent models, enterprise platforms, and connected digital solutions across four services: EdTech, Governance, AI Model, and Logistics.',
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
    a: 'Both are part of how we work: custom AI and software, reusable enterprise platforms, and technology applied to defined industry problems. The right model is agreed for each engagement.',
  },
  {
    q: 'How does an engagement start?',
    a: 'With a conversation. We begin by understanding the organization, the problem, the users, and the data, then propose an approach before any build work starts.',
  },
  {
    q: 'How do you approach security and privacy?',
    a: 'Product systems use secured backend services, authentication, permissions, monitoring, and controlled data access. We collect only the data a solution needs and keep human oversight in the loop.',
  },
]
