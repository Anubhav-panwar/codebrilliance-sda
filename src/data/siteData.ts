import heroAgencyImg from '../assets/images/hero_software_agency.jpg';
import serviceWebImg from '../assets/images/service_custom_websites.jpg';
import serviceEcomImg from '../assets/images/service_ecommerce.jpg';
import serviceSaasImg from '../assets/images/service_custom_saas.jpg';
import serviceAiImg from '../assets/images/service_ai_automation.jpg';
import serviceUiUxImg from '../assets/images/service_ui_ux_design.jpg';
import serviceCrmImg from '../assets/images/service_crm_erp.jpg';
import serviceDevOpsImg from '../assets/images/service_cloud_devops.jpg';

import whyBusinessImg from '../assets/images/why_business.jpg';
import whyArchImg from '../assets/images/why_architecture.jpg';
import whySecurityImg from '../assets/images/why_security.jpg';
import whyPmImg from '../assets/images/why_pm.jpg';

import propertyImg from '../assets/images/project_property_marketplace_1798052564454.jpg';
import puregrowImg from '../assets/images/project_puregrow_1798052566703.jpg';
import aiInterviewImg from '../assets/images/project_ai_interview_1798052566322.jpg';
import virtualTourImg from '../assets/images/project_virtual_tour_1798052567745.jpg';
import taxiAppImg from '../assets/images/project_taxi_app_1798052567461.jpg';
import studioWorkspaceImg from '../assets/images/studio_about_workspace_1798052568387.jpg';

export type StaticPagePath =
  | '/'
  | '/services'
  | '/work'
  | '/about'
  | '/why-us'
  | '/process'
  | '/industries'
  | '/contact';

export type PagePath = StaticPagePath | `/work/${string}`;

export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Mobile Apps'
  | 'AI Solutions'
  | 'E-Commerce'
  | 'Enterprise Software';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  technologies: string[];
  deliverables: string[];
  typicalTimeline: string;
  accent: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  clientType: string;
  duration: string;
  role: string;
  statusLabel: string;
  region: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: { value: string; label: string }[];
  architecture: { layer: string; detail: string }[];
  engineeringDecisions: { title: string; rationale: string }[];
  sprintTimeline: { phase: string; window: string; deliverable: string }[];
  stakeholderNote: { quote: string; attribution: string };
  keyFeatures: string[];
  technologies: string[];
  themeBg: string;
  themeText: string;
  accent: string;
  heroImage: string;
  secondaryImage: string;
  mockupType:
    | 'property'
    | 'puregrow'
    | 'ai-interview'
    | 'workforce'
    | 'virtual-tour'
    | 'taxi';
  screenNotes: {
    label: string;
    caption: string;
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  cadence: string;
  summary: string;
  outputs: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  image: string | null;
  accent: string;
}

export interface WhyChooseUsItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  highlights: string[];
  image: string;
  accent: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'Mobile' | 'Design';
  color: string;
  bg: string;
  border: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const SITE_CONFIG = {
  companyName: 'CodeBrilliance',
  tagline: 'Engineering Ideas Into Digital Excellence.',
  email: 'hello@codebrilliance.io',
  phoneDisplay: '+44 20 7946 0821',
  whatsappUrl: 'https://wa.me/442079460821',
  scheduleMeetingUrl: 'https://cal.com/codebrilliance',
  contactApiUrl: (import.meta.env.VITE_CONTACT_API_URL as string | undefined) || '',
  regions: 'USA · UK · Canada · Australia · Europe',
  heroImage: heroAgencyImg,
  studioImage: studioWorkspaceImg,
  stats: [
    { value: '50+', label: 'Production Launches' },
    { value: '98%', label: 'Client Retention' },
    { value: '5', label: 'Global Regions' },
    { value: '100%', label: 'Source & IP Ownership' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
};

export const NAV_LINKS: { label: string; path: StaticPagePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Why Us', path: '/why-us' },
  { label: 'Process', path: '/process' },
  { label: 'Industries', path: '/industries' },
];

export const TECH_STACK: TechStackItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    color: '#0284C7',
    bg: '#E0F2FE',
    border: '#7DD3FC',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    color: '#0F172A',
    bg: '#E2E8F0',
    border: '#94A3B8',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    color: '#1D4ED8',
    bg: '#DBEAFE',
    border: '#93C5FD',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    color: '#B45309',
    bg: '#FEF3C7',
    border: '#FCD34D',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend',
    color: '#DC2626',
    bg: '#FEE2E2',
    border: '#FCA5A5',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    color: '#4F46E5',
    bg: '#E0E7FF',
    border: '#A5B4FC',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    color: '#15803D',
    bg: '#DCFCE7',
    border: '#86EFAC',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    color: '#1E40AF',
    bg: '#EFF6FF',
    border: '#60A5FA',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    color: '#0369A1',
    bg: '#E0F2FE',
    border: '#38BDF8',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    color: '#0F766E',
    bg: '#CCFBF1',
    border: '#5EEAD4',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    color: '#166534',
    bg: '#DCFCE7',
    border: '#4ADE80',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud',
    color: '#C2410C',
    bg: '#FFEDD5',
    border: '#FDBA74',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud',
    color: '#1D4ED8',
    bg: '#DBEAFE',
    border: '#60A5FA',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Cloud',
    color: '#D97706',
    bg: '#FEF3C7',
    border: '#FBBF24',
  },
  {
    id: 'reactnative',
    name: 'React Native',
    category: 'Mobile',
    color: '#0E7490',
    bg: '#CFFAFE',
    border: '#67E8F9',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Design',
    color: '#9333EA',
    bg: '#F3E8FF',
    border: '#D8B4FE',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-websites',
    number: '01',
    title: 'Custom Website Development',
    shortDesc:
      'High-speed marketing flagships, editorial platforms, and conversion-focused web experiences engineered from scratch.',
    fullDesc:
      'We architect bespoke websites with sub-second page loads, technical SEO foundations, accessible semantic markup, and headless CMS workflows so your team can publish effortlessly without compromising design integrity.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Headless CMS'],
    deliverables: [
      'Responsive component library & design system',
      'CMS schema, live previews & editorial workflow',
      'Technical SEO, structured data & Core Web Vitals tuning',
      'Analytics instrumentation & WCAG accessibility audit',
    ],
    typicalTimeline: '4–8 weeks',
    accent: '#2563EB',
    image: serviceWebImg,
  },
  {
    id: 'mobile-apps',
    number: '02',
    title: 'Mobile App Development',
    shortDesc:
      'Cross-platform iOS and Android applications featuring crisp native gestures, offline resilience, and real-time updates.',
    fullDesc:
      'From consumer marketplaces to field-service tools, we ship mobile products built for smooth 60fps interaction, reliable push notifications, biometric login, and automated App Store and Play Store release pipelines.',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Node.js', 'REST / GraphQL'],
    deliverables: [
      'iOS & Android production builds',
      'Offline caching & real-time state synchronization',
      'Push notifications, deep linking & Stripe/Apple Pay',
      'Automated release pipelines & crash telemetry',
    ],
    typicalTimeline: '8–14 weeks',
    accent: '#1D4ED8',
    image: serviceUiUxImg,
  },
  {
    id: 'ecommerce',
    number: '03',
    title: 'E-Commerce Development',
    shortDesc:
      'Tailored storefronts, recurring subscription commerce engines, multi-currency checkouts, and ERP integrations.',
    fullDesc:
      'Whether launching a DTC flagship or modernizing a legacy catalog, we craft fast product discovery flows, recurring subscription controls, fulfillment sync, and resilient payment gateways across global currencies.',
    technologies: ['React', 'Next.js', 'Laravel', 'Node.js', 'Stripe', 'MySQL'],
    deliverables: [
      'Custom storefront & merchandising architecture',
      'Cart, checkout, subscriptions & multi-currency tax logic',
      'Inventory, shipping carrier & ERP API integrations',
      'Order management & self-serve customer portal',
    ],
    typicalTimeline: '6–12 weeks',
    accent: '#15803D',
    image: serviceEcomImg,
  },
  {
    id: 'custom-saas',
    number: '04',
    title: 'Custom Software & SaaS Development',
    shortDesc:
      'Multi-tenant SaaS platforms, customer portals, and mission-critical web applications built for long-term scale.',
    fullDesc:
      'We partner with founders and engineering leaders to turn complex workflows into dependable cloud software—complete with tenant isolation, role-based access control, billing automation, audit logs, and test suites.',
    technologies: ['React', 'Node.js', 'Laravel', 'PostgreSQL', 'TypeScript', 'Docker'],
    deliverables: [
      'System architecture blueprint & relational schema',
      'Multi-tenant auth, RBAC & subscription billing',
      'Documented REST / GraphQL partner APIs',
      'CI/CD pipeline & automated integration tests',
    ],
    typicalTimeline: '10–20 weeks',
    accent: '#4F46E5',
    image: serviceSaasImg,
  },
  {
    id: 'ai-automation',
    number: '05',
    title: 'AI & Automation Solutions',
    shortDesc:
      'Practical LLM orchestration, intelligent document extraction, semantic search, and workflow automation grounded in your data.',
    fullDesc:
      'We skip hype and build production-grade AI tooling that eliminates repetitive work: retrieval-augmented search, structured extraction, adaptive evaluation workflows, human review queues, and strict latency/cost guardrails.',
    technologies: ['Python', 'Node.js', 'AI APIs', 'PostgreSQL', 'React', 'Queues'],
    deliverables: [
      'AI readiness review & ROI prioritization',
      'Secure server-side model orchestration & eval harness',
      'Document parsing, vector search & workflow triggers',
      'Observability, rate limits & privacy safeguards',
    ],
    typicalTimeline: '4–10 weeks',
    accent: '#4338CA',
    image: serviceAiImg,
  },
  {
    id: 'ui-ux-design',
    number: '06',
    title: 'UI/UX Design',
    shortDesc:
      'Research-driven product design, interactive Figma prototypes, motion direction, and scalable tokenized design systems.',
    fullDesc:
      'Every great product starts with clear user journeys and sharp visual hierarchy. We map flows, validate interactive prototypes with real stakeholders, and deliver developer-ready design tokens and components.',
    technologies: ['Figma', 'Design Systems', 'Prototyping', 'Accessibility', 'Motion Specs'],
    deliverables: [
      'Information architecture & end-to-end flow maps',
      'High-fidelity responsive interface design',
      'Interactive clickable prototypes for stakeholder testing',
      'Tokenized Figma component library',
    ],
    typicalTimeline: '3–6 weeks',
    accent: '#7C3AED',
    image: serviceUiUxImg,
  },
  {
    id: 'crm-erp',
    number: '07',
    title: 'CRM & ERP Development',
    shortDesc:
      'Purpose-built internal platforms unifying sales pipelines, contractor onboarding, compliance records, and reporting.',
    fullDesc:
      'Replace fragmented spreadsheets and disconnected point tools with a unified internal platform modeled directly around your operations—complete with approval hierarchies, audit trails, reminders, and exportable reports.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'React', 'PostgreSQL', 'Redis'],
    deliverables: [
      'Custom workflow engine & approval hierarchies',
      'Document vault, compliance & expiry automation',
      'Executive dashboards & CSV/PDF reporting',
      'Legacy data migration & team onboarding guides',
    ],
    typicalTimeline: '8–16 weeks',
    accent: '#0F4C81',
    image: serviceCrmImg,
  },
  {
    id: 'cloud-devops',
    number: '08',
    title: 'Cloud & DevOps Solutions',
    shortDesc:
      'Containerized deployments, cloud infrastructure automation, observability, backups, and performance hardening on AWS.',
    fullDesc:
      'Keep production calm and predictable with reproducible infrastructure-as-code, zero-downtime deployment pipelines, automated snapshots, security hardening, and proactive uptime monitoring.',
    technologies: ['AWS', 'Docker', 'CI/CD', 'Nginx', 'PostgreSQL', 'Terraform'],
    deliverables: [
      'Cloud architecture & cost-rightsizing audit',
      'Dockerized staging & production clusters',
      'Automated CI/CD, migrations & instant rollbacks',
      'Centralized logs, uptime alerts & DR playbooks',
    ],
    typicalTimeline: '2–6 weeks',
    accent: '#2563EB',
    image: serviceDevOpsImg,
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'Mobile Apps',
  'AI Solutions',
  'E-Commerce',
  'Enterprise Software',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'property-marketplace-crm',
    number: '01',
    title: 'Property Marketplace & CRM',
    subtitle: 'UK Rental Marketplace, Matching Engine & Leasing Pipeline',
    clientType: 'London PropTech & Lettings Group',
    duration: '16 Weeks',
    role: 'Product Design · Full-Stack Architecture · CRM Engineering',
    statusLabel: 'Enterprise PropTech',
    region: 'United Kingdom',
    categories: ['Web Development', 'Enterprise Software'],
    summary:
      'A unified UK residential rental platform combining intelligent renter matching, automated viewing scheduling, and a real-time leasing CRM.',
    overview:
      'Built for multi-branch UK letting agencies and institutional landlords, this platform unifies a high-speed renter property marketplace with a dedicated back-office CRM covering enquiries, viewing calendars, referencing status, and tenancy renewals.',
    challenge:
      'Letting teams previously lost high-intent applicants across fragmented listing portals, shared email inboxes, manual viewing spreadsheets, and disconnected referencing trackers.',
    solution:
      'We architected a single source of truth backed by a normalized MySQL schema and Laravel + Node.js API services where every listing, renter preference profile, viewing slot, and offer syncs automatically across agent and applicant portals.',
    impact:
      'Reduced enquiry-to-viewing turnaround times significantly while giving branch directors real-time visibility across every active tenancy pipeline.',
    metrics: [
      { value: '42%', label: 'Faster Enquiry-to-Viewing' },
      { value: '3.1x', label: 'Agent Pipeline Throughput' },
      { value: '99.95%', label: 'Platform Uptime' },
    ],
    architecture: [
      { layer: 'Frontend Portal', detail: 'React + TypeScript search UI with instant map bounds and saved alert filters' },
      { layer: 'API & Matching Core', detail: 'Laravel & Node.js weighted commute, budget, and amenity scoring engine' },
      { layer: 'Persistence & Sync', detail: 'MySQL relational pipeline + calendar webhook integration for agent viewings' },
    ],
    engineeringDecisions: [
      {
        title: 'Normalized Leasing State Machine',
        rationale: 'Modeled every tenancy transition as explicit database states so referencing, deposits, and move-in dates remain auditable across branches.',
      },
      {
        title: 'Geospatial Radius & Commute Indexing',
        rationale: 'Pre-indexed London Tube & rail zones to serve instant commute-filtered property matches under 60ms without external API bottlenecks.',
      },
      {
        title: 'Two-Way Agent Calendar Sync',
        rationale: 'Prevented double-booked property viewings via idempotent calendar webhooks and real-time slot locking during booking.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–3', deliverable: 'Domain modeling, renter UX flows & relational schema' },
      { phase: 'Phase 02', window: 'Weeks 4–8', deliverable: 'Listing search, map bounds & preference matching engine' },
      { phase: 'Phase 03', window: 'Weeks 9–13', deliverable: 'Kanban leasing CRM, calendar sync & landlord portal' },
      { phase: 'Phase 04', window: 'Weeks 14–16', deliverable: 'Load testing, branch permissions QA & UK cloud launch' },
    ],
    stakeholderNote: {
      quote: 'Consolidating our renter portal and branch leasing board into one system eliminated hours of daily spreadsheet reconciliation across all London offices.',
      attribution: 'Operations Director · UK Residential Lettings Partner',
    },
    keyFeatures: [
      'Preference-based property matching across commute, budget, and amenities',
      'Advanced map and radius search with saved alert digests',
      'Self-serve renter profiles with document readiness checklists',
      'Calendar-synced viewing coordination for agents and applicants',
      'Kanban leasing CRM tracking enquiries from lead to move-in',
      'Multi-branch agency permissions and landlord status summaries',
    ],
    technologies: ['Laravel', 'React', 'Node.js', 'TypeScript', 'MySQL'],
    themeBg: '#EEF2FF',
    themeText: '#090D16',
    accent: '#2563EB',
    heroImage: propertyImg,
    secondaryImage: serviceWebImg,
    mockupType: 'property',
    screenNotes: [
      {
        label: 'Marketplace Search & Matching',
        caption: 'Renter discovery view with structured filter controls and instant match scoring.',
      },
      {
        label: 'Leasing Pipeline CRM',
        caption: 'Unified agent board linking enquiries, scheduled viewings, and referencing stages.',
      },
      {
        label: 'Mobile Viewing Companion',
        caption: 'Streamlined renter app for confirming appointments and uploading verification docs.',
      },
    ],
  },
  {
    id: 'puregrow',
    number: '02',
    title: 'PureGrow',
    subtitle: 'Organic Grocery E-Commerce & Subscription Platform',
    clientType: 'Direct-to-Consumer Food & Farm Collective',
    duration: '12 Weeks',
    role: 'UX Direction · Mobile & Web Storefront · Subscription Engine',
    statusLabel: 'Commerce & Mobile',
    region: 'International',
    categories: ['E-Commerce', 'Mobile Apps', 'AI Solutions'],
    summary:
      'A tactile organic grocery experience with personalised aisles, one-tap recurring box subscriptions, route scheduling, and a smart pantry assistant.',
    overview:
      'PureGrow pairs calm, editorial food storytelling with a flexible recurring commerce engine. Shoppers discover seasonal farm produce, adjust weekly boxes in seconds, and turn meal plans into instant basket additions.',
    challenge:
      'Conventional online grocers overwhelm shoppers on mobile with dense catalog tables and rigid subscription rules that trigger skipped deliveries and high churn.',
    solution:
      'We engineered a serene React & React Native storefront backed by Node.js, Prisma, and MySQL—supporting effortless one-tap box swaps, live Firebase delivery tracking, and an AI-assisted pantry pairing flow.',
    impact:
      'Elevated mobile checkout completion and recurring box retention through friction-free subscription management and curated discovery.',
    metrics: [
      { value: '+38%', label: 'Repeat Box Retention' },
      { value: '1.1s', label: 'Mobile Storefront Load' },
      { value: '94%', label: 'On-Time Slot Accuracy' },
    ],
    architecture: [
      { layer: 'Storefront & Mobile', detail: 'React web storefront + mobile-first subscription builder with optimistic UI' },
      { layer: 'Commerce Backend', detail: 'Node.js, Express & Prisma orchestrating inventory, recurring billing & swaps' },
      { layer: 'Real-Time Logistics', detail: 'Firebase live dispatch tracking paired with MySQL farm-lot freshness data' },
    ],
    engineeringDecisions: [
      {
        title: 'Optimistic Subscription Box Swaps',
        rationale: 'Updated item swaps instantly on client state while reconciling harvest allocations asynchronously to make mobile customization feel effortless.',
      },
      {
        title: 'Perishable Lot Inventory Locking',
        rationale: 'Built time-boxed checkout reservations so limited-harvest farm boxes never oversell during peak Thursday evening cutoffs.',
      },
      {
        title: 'Recipe-to-Cart Pantry Assistant',
        rationale: 'Parsed structured ingredient sets against household dietary flags to suggest one-tap seasonal pairings without cluttered upsells.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–2', deliverable: 'Customer journey mapping & editorial commerce design system' },
      { phase: 'Phase 02', window: 'Weeks 3–6', deliverable: 'Seasonal storefront, Prisma catalog API & Stripe billing' },
      { phase: 'Phase 03', window: 'Weeks 7–10', deliverable: 'Subscription swap engine, pantry helper & courier tracking' },
      { phase: 'Phase 04', window: 'Weeks 11–12', deliverable: 'Mobile performance optimization & farm supplier admin tools' },
    ],
    stakeholderNote: {
      quote: 'Giving subscribers a calm, 10-second way to swap produce and pause deliveries completely transformed our weekly box retention.',
      attribution: 'Head of Digital Commerce · Organic Food Collective',
    },
    keyFeatures: [
      'Personalised seasonal produce discovery and dietary filtering',
      'Flexible weekly and bi-weekly box subscription management',
      'Integrated online checkout with saved payment methods',
      'Delivery slot scheduling and live dispatch status tracking',
      'Intelligent shopping assistant for ingredient pairing and reorders',
      'Admin catalog management for farm suppliers and stock freshness',
    ],
    technologies: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL', 'Firebase'],
    themeBg: '#EAF2EC',
    themeText: '#102418',
    accent: '#15803D',
    heroImage: puregrowImg,
    secondaryImage: serviceEcomImg,
    mockupType: 'puregrow',
    screenNotes: [
      {
        label: 'Mobile Storefront',
        caption: 'Editorial organic aisles tailored to weekly household preferences.',
      },
      {
        label: 'Subscription Builder',
        caption: 'One-tap produce swaps, pause controls, and transparent delivery windows.',
      },
      {
        label: 'Smart Shopping Assistant',
        caption: 'Ingredient suggestions converting meal plans directly into basket additions.',
      },
    ],
  },
  {
    id: 'ai-interview-platform',
    number: '03',
    title: 'AI Interview Platform',
    subtitle: 'Adaptive Technical & Behavioural Screening Workspace',
    clientType: 'Global Remote Talent & HR Tech Platform',
    duration: '14 Weeks',
    role: 'AI Orchestration · Video Workspace UI · Rubric System',
    statusLabel: 'AI & SaaS',
    region: 'Global Remote',
    categories: ['AI Solutions', 'Web Development'],
    summary:
      'An AI-assisted recruitment workspace delivering adaptive follow-up questioning, structured candidate video sessions, and rubric-driven review boards.',
    overview:
      'Designed for distributed engineering and hiring teams across time zones, this platform standardizes first-round technical and behavioral screening while keeping human recruiters firmly in charge of final hiring decisions.',
    challenge:
      'High-growth teams spend hundreds of engineering hours repeating baseline screening calls while unstructured interview notes make fair candidate comparisons difficult.',
    solution:
      'We built a distraction-free browser screening room wired to a Python LLM evaluation pipeline and Node.js media orchestration layer—combining live video capture, adaptive follow-up prompts, indexed transcripts, and structured rubric scorecards.',
    impact:
      'Freed senior interviewers from repetitive initial screens while improving rubric consistency and review turnaround across remote hiring panels.',
    metrics: [
      { value: '65%', label: 'Screening Hours Saved' },
      { value: '<350ms', label: 'Prompt Turnaround' },
      { value: '100%', label: 'Human-Reviewed Decisions' },
    ],
    architecture: [
      { layer: 'Candidate Workspace', detail: 'Browser WebRTC video room with automated audio/camera readiness checks' },
      { layer: 'AI Evaluation Pipeline', detail: 'Python LLM orchestration generating contextual follow-ups & structured transcripts' },
      { layer: 'Reviewer Console', detail: 'React dashboard with timestamped highlights, competency scores & ATS webhooks' },
    ],
    engineeringDecisions: [
      {
        title: 'Strict Human-in-the-Loop Guardrails',
        rationale: 'Configured AI outputs strictly as structured competency evidence linked to video timestamps—never automated pass/fail rejections.',
      },
      {
        title: 'Streaming Transcript & Prompt Queue',
        rationale: 'Decoupled audio transcription from follow-up prompt generation via async workers to keep interviewer latency under 350ms.',
      },
      {
        title: 'Zero-Install Browser Device Diagnostics',
        rationale: 'Built pre-flight mic, camera, and bandwidth verification directly in React so candidates never lose interviews to setup glitches.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–3', deliverable: 'Competency rubric taxonomy & accessible interview room UX' },
      { phase: 'Phase 02', window: 'Weeks 4–7', deliverable: 'Browser video capture, chunked upload & transcription pipeline' },
      { phase: 'Phase 03', window: 'Weeks 8–11', deliverable: 'Python adaptive follow-up engine & recruiter review console' },
      { phase: 'Phase 04', window: 'Weeks 12–14', deliverable: 'Bias-check rubric audits, ATS webhooks & security hardening' },
    ],
    stakeholderNote: {
      quote: 'Our engineering leads now review deep technical signal in 8 minutes instead of running 20 identical intro phone screens a week.',
      attribution: 'VP of Talent Engineering · Distributed SaaS Client',
    },
    keyFeatures: [
      'Role-calibrated interview templates and competency rubrics',
      'Adaptive follow-up questioning driven by candidate responses',
      'Distraction-free browser video interview room with device checks',
      'Automated transcript indexing with recruiter highlight markers',
      'Side-by-side human review dashboard with bias-aware checklists',
      'Audit-ready candidate feedback summaries and ATS export options',
    ],
    technologies: ['React', 'Node.js', 'Python', 'AI APIs', 'MySQL'],
    themeBg: '#090D16',
    themeText: '#F8F9FC',
    accent: '#4F46E5',
    heroImage: serviceAiImg,
    secondaryImage: aiInterviewImg,
    mockupType: 'ai-interview',
    screenNotes: [
      {
        label: 'Live Screening Room',
        caption: 'Minimal video interface keeping candidates focused with clear prompt cues.',
      },
      {
        label: 'Evaluation Dashboard',
        caption: 'Structured rubric breakdown pairing AI-drafted notes with recruiter overrides.',
      },
      {
        label: 'Question Flow Designer',
        caption: 'Visual builder for role competencies, follow-up rules, and timing budgets.',
      },
    ],
  },
  {
    id: 'enterprise-workforce-management',
    number: '04',
    title: 'Enterprise Workforce Management',
    subtitle: 'Contractor Onboarding, Compliance & Site Access Platform',
    clientType: 'Multi-Site Infrastructure & Facilities Operator',
    duration: '15 Weeks',
    role: 'Enterprise Architecture · Compliance Workflows · Portal UI',
    statusLabel: 'Enterprise Systems',
    region: 'UK & Europe',
    categories: ['Enterprise Software', 'Web Development'],
    summary:
      'An enterprise operations platform centralizing contractor onboarding, credential verification, expiry escalation alerts, and site gate clearance.',
    overview:
      'Engineered for multi-site construction, facilities, and logistics organizations, this compliance console provides safety directors and site managers with real-time verification status before any contractor accesses a job site.',
    challenge:
      'Expired safety tickets, manual email sign-offs, and scattered PDFs exposed regional operations to audit gaps and slowed contractor mobilization.',
    solution:
      'Built on Laravel, PHP, and MySQL, we implemented a strict verification state machine—automating license uploads, multi-stage safety manager sign-off, 30/14/7-day expiry alerts, and QR badge check-in validation.',
    impact:
      'Eliminated manual spreadsheet tracking and cut new contractor site-clearance onboarding from days to hours.',
    metrics: [
      { value: '3.2x', label: 'Faster Site Onboarding' },
      { value: '100%', label: 'Audit Trail Coverage' },
      { value: 'Zero', label: 'Lapsed Ticket Entries' },
    ],
    architecture: [
      { layer: 'Compliance State Machine', detail: 'Laravel rule engine enforcing document, insurance & induction prerequisites' },
      { layer: 'Alert & Notification Bus', detail: 'Automated scheduled queue scanning expiring certificates 30/14/7 days out' },
      { layer: 'Gate Check-In Interface', detail: 'Fast QR verification endpoint validating live contractor clearance status' },
    ],
    engineeringDecisions: [
      {
        title: 'Immutable Audit Log Ledger',
        rationale: 'Recorded every document upload, reviewer approval, and rejection with cryptographic timestamps for external HSE safety inspections.',
      },
      {
        title: 'Multi-Stage Expiry Escalation Engine',
        rationale: 'Automated tiered alerts to contractors at 30 days, supervisors at 14 days, and site gate locks on expiry day.',
      },
      {
        title: 'Offline-Resilient Gate QR Verification',
        rationale: 'Signed clearance passes with short-lived cryptographic tokens so gate tablets verify active credentials even in low-signal depots.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–3', deliverable: 'HSE compliance rules mapping & multi-role permission matrix' },
      { phase: 'Phase 02', window: 'Weeks 4–8', deliverable: 'Self-serve contractor onboarding & encrypted document vault' },
      { phase: 'Phase 03', window: 'Weeks 9–12', deliverable: 'Approval queues, automated expiry jobs & site QR pass engine' },
      { phase: 'Phase 04', window: 'Weeks 13–15', deliverable: 'Legacy spreadsheet migration, penetration testing & rollout' },
    ],
    stakeholderNote: {
      quote: 'Site safety managers can confirm any subcontractor’s certifications and site induction status in three seconds at the gate.',
      attribution: 'Compliance & Safety Lead · European Infrastructure Group',
    },
    keyFeatures: [
      'Self-service contractor onboarding portal with guided document uploads',
      'Multi-stage employee verification and compliance approval queues',
      'Automated certification expiry tracking and email escalation alerts',
      'Role-based site access control with QR badge check-in readiness',
      'Centralized incident notes, induction checklists, and audit history',
      'Exportable compliance matrix reports for leadership and auditors',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    themeBg: '#EDF2F7',
    themeText: '#090D16',
    accent: '#1D4ED8',
    heroImage: serviceCrmImg,
    secondaryImage: whySecurityImg,
    mockupType: 'workforce',
    screenNotes: [
      {
        label: 'Compliance Overview Console',
        caption: 'Live directory highlighting active approvals, pending reviews, and upcoming renewals.',
      },
      {
        label: 'Contractor Record & Docs',
        caption: 'Structured dossier tracking verified IDs, safety tickets, and audit trail timestamps.',
      },
      {
        label: 'Site Gate Check-In Flow',
        caption: 'Fast mobile-friendly lookup validating current site access clearance.',
      },
    ],
  },
  {
    id: 'virtual-property-tours',
    number: '05',
    title: 'Virtual Property Tours',
    subtitle: 'Interactive 360° Architectural Walkthrough Experience',
    clientType: 'International Luxury Real Estate Developer',
    duration: '10 Weeks',
    role: 'WebGL / Three.js Engineering · Spatial UI · Next.js',
    statusLabel: 'Interactive 3D Web',
    region: 'Global Luxury',
    categories: ['Web Development'],
    summary:
      'An immersive browser-based architectural showcase with 360-degree room transitions, interactive floor plans, and spatial specification hotspots.',
    overview:
      'Created for prime residential developments and architectural studios, this web experience lets international buyers inspect sightlines, spatial flow, and material finishes directly in the browser with zero app installs.',
    challenge:
      'Flat photography galleries fail to convey room proportions and transitions across multi-level residences—slowing cross-border buyer engagement.',
    solution:
      'Engineered with Next.js, TypeScript, and Three.js, the experience combines smooth panoramic camera interpolation, an interactive floor-plan minimap, material spec hotspots, and progressive asset streaming.',
    impact:
      'Transformed remote private briefings by giving international buyers an intuitive spatial understanding before flying on site.',
    metrics: [
      { value: '4m 40s', label: 'Avg. Tour Engagement' },
      { value: '60fps', label: 'Desktop & Mobile Render' },
      { value: '0', label: 'Plugins Required' },
    ],
    architecture: [
      { layer: '3D Spatial Canvas', detail: 'Three.js panoramic sphere renderer with damped inertia & smooth transitions' },
      { layer: 'Next.js Edge Shell', detail: 'Progressive mipmap texture streaming with graceful low-bandwidth fallbacks' },
      { layer: 'Spatial HUD Overlay', detail: 'Synchronized floor-plan minimap, material drawer & direct enquiry triggers' },
    ],
    engineeringDecisions: [
      {
        title: 'Progressive Tile & Mipmap Streaming',
        rationale: 'Loaded lightweight preview spheres in under 400ms while progressively streaming 8K architectural textures on demand.',
      },
      {
        title: 'Synchronized SVG Floor-Plan Minimap',
        rationale: 'Bound WebGL camera yaw angles directly to an interactive SVG floor plan radar so buyers never lose spatial orientation.',
      },
      {
        title: 'Damped Touch & Pointer Orbiting',
        rationale: 'Tuned spherical inertia physics separately for desktop mouse and mobile touch gestures for effortless room navigation.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–2', deliverable: 'Spatial navigation spec, architectural HUD & floor-plan map' },
      { phase: 'Phase 02', window: 'Weeks 3–5', deliverable: 'Three.js panoramic WebGL engine & progressive asset loader' },
      { phase: 'Phase 03', window: 'Weeks 6–8', deliverable: 'Interactive hotspots, material drawers & guided sales mode' },
      { phase: 'Phase 04', window: 'Weeks 9–10', deliverable: 'Mobile Safari/Chrome GPU profiling & CDN edge deployment' },
    ],
    stakeholderNote: {
      quote: 'Overseas buyers walk through every terrace and floor level during a single video call and leave with complete confidence.',
      attribution: 'Head of Private Sales · Architectural Development Studio',
    },
    keyFeatures: [
      'Smooth 360-degree panoramic room inspection with touch and drag support',
      'Interactive floor-plan switcher linking every zone in one click',
      'Contextual architectural hotspots revealing materials and dimensions',
      'Guided tour mode for sales presentations and remote briefings',
      'Progressive image loading with graceful low-bandwidth fallback',
      'Direct viewing enquiry drawer synced to property reference IDs',
    ],
    technologies: ['Next.js', 'TypeScript', 'Three.js'],
    themeBg: '#111622',
    themeText: '#F8F9FC',
    accent: '#6366F1',
    heroImage: virtualTourImg,
    secondaryImage: serviceUiUxImg,
    mockupType: 'virtual-tour',
    screenNotes: [
      {
        label: 'Panoramic Villa Canvas',
        caption: 'Interactive viewport with calm lighting presets and effortless camera drag.',
      },
      {
        label: 'Spatial Floor Plan HUD',
        caption: 'Compact minimap indicating active room node and camera orientation.',
      },
      {
        label: 'Material Hotspot Inspector',
        caption: 'Clean side drawer surfacing room dimensions, glazing specs, and finishes.',
      },
    ],
  },
  {
    id: 'taxi-booking-application',
    number: '06',
    title: 'Taxi Booking Application',
    subtitle: 'On-Demand Ride Booking, Dispatch & Fleet Dashboard',
    clientType: 'Regional Urban & Airport Mobility Network',
    duration: '14 Weeks',
    role: 'Mobile Apps · Dispatch Console · Real-Time Backend',
    statusLabel: 'Mobility Suite',
    region: 'International',
    categories: ['Mobile Apps', 'Web Development'],
    summary:
      'A high-contrast ride-hailing suite connecting passenger booking apps, driver dispatch workflows, upfront fare estimation, and fleet operations.',
    overview:
      'Designed around clarity in motion, this mobility platform unifies instant pickup booking for passengers, distraction-free job acceptance for drivers, and real-time zone oversight for dispatchers.',
    challenge:
      'Regional fleet operators needed modern consumer mobile booking and transparent upfront pricing to compete effectively while keeping telephone and corporate account dispatch unified.',
    solution:
      'We crafted a distinctive high-contrast yellow-and-charcoal design system across React Native passenger/driver apps and a React + Node.js + PostgreSQL dispatch console with live ETA telemetry.',
    impact:
      'Modernized regional fleet dispatch by consolidating app bookings, airport pre-schedules, and corporate rides into one real-time platform.',
    metrics: [
      { value: '<8s', label: 'Booking Confirmation' },
      { value: '24/7', label: 'Live Fleet Telemetry' },
      { value: '3 Apps', label: 'Rider · Driver · Ops' },
    ],
    architecture: [
      { layer: 'Passenger & Driver Apps', detail: 'React Native cross-platform apps with live geolocation & one-hand controls' },
      { layer: 'Dispatch Engine', detail: 'Node.js WebSocket matching service pairing drivers by zone, class & ETA' },
      { layer: 'Fleet Ledger', detail: 'PostgreSQL transactional trip history, fare calculation & corporate invoicing' },
    ],
    engineeringDecisions: [
      {
        title: 'Deterministic Upfront Fare Engine',
        rationale: 'Combined distance matrix geometry, airport zone surcharges, and vehicle class multipliers into transparent quoted fares prior to booking.',
      },
      {
        title: 'Low-Latency WebSocket Dispatch Loop',
        rationale: 'Built heartbeat-resilient socket rooms so drivers receive ride offers and route updates reliably even when switching mobile towers.',
      },
      {
        title: 'Unified Phone & App Queue Console',
        rationale: 'Allowed human call-center dispatchers to inject airport or corporate pre-bookings directly into the automated driver allocation pool.',
      },
    ],
    sprintTimeline: [
      { phase: 'Phase 01', window: 'Weeks 1–3', deliverable: 'High-contrast mobility UI system & trip state machine' },
      { phase: 'Phase 02', window: 'Weeks 4–7', deliverable: 'Rider booking flow, fare estimator & driver React Native app' },
      { phase: 'Phase 03', window: 'Weeks 8–11', deliverable: 'WebSocket live tracking, fleet dispatch board & corporate accounts' },
      { phase: 'Phase 04', window: 'Weeks 12–14', deliverable: 'Field GPS testing, App Store/Play Store release & fleet rollout' },
    ],
    stakeholderNote: {
      quote: 'Unifying mobile bookings with our airport pre-schedule desk cut dispatch bottlenecks during peak morning arrivals.',
      attribution: 'Fleet Operations Director · Regional Mobility Operator',
    },
    keyFeatures: [
      'Instant ride booking and advance airport/corporate scheduling',
      'Transparent upfront fare estimator with vehicle class options',
      'Real-time driver tracking map and pickup ETA notifications',
      'Driver onboarding, shift availability, and earnings ledger',
      'Admin dispatch console for zone assignment and trip oversight',
      'Digital receipts, support notes, and saved frequent locations',
    ],
    technologies: ['React Native', 'React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    themeBg: '#16171A',
    themeText: '#F8F9FC',
    accent: '#F5C400',
    heroImage: taxiAppImg,
    secondaryImage: serviceDevOpsImg,
    mockupType: 'taxi',
    screenNotes: [
      {
        label: 'Passenger Booking App',
        caption: 'Bold high-contrast fare picker and live route summary engineered for one-hand use.',
      },
      {
        label: 'Driver Trip Companion',
        caption: 'Uncluttered accept/decline flow with pickup countdown and route guidance.',
      },
      {
        label: 'Fleet Dispatch Console',
        caption: 'Operations board surfacing active rides, scheduled pickups, and zone status.',
      },
    ],
  },
];

export const ABOUT_CONTENT = {
  heading: 'Senior Engineers. Product Designers. Zero Agency Bloat.',
  lead:
    'CodeBrilliance is an independent software engineering studio built by full-stack architects, UI/UX designers, and technical strategists who care equally about product elegance and system reliability.',
  body:
    'We partner directly with ambitious founders, CTOs, and operations leaders across the USA, UK, Canada, Australia, and Europe. Rather than handing projects through layers of account managers, you work side by side with the senior engineers writing your production code and the designers crafting every user interaction.',
  standards: [
    {
      label: 'Full IP & Source Ownership',
      detail: 'Clean, documented Git repositories owned 100% by your organization from day one.',
    },
    {
      label: 'Weekly Staging Releases',
      detail: 'Every sprint ends with a live testable build and recorded walkthrough.',
    },
    {
      label: 'Typed, Review-Gated Code',
      detail: 'Strict TypeScript, automated linting, peer pull-request reviews, and test suites.',
    },
    {
      label: 'Time-Zone Overlap Coverage',
      detail: 'Structured daily collaboration across GMT/BST, EST, PST, and AEST teams.',
    },
  ],
  pillars: [
    {
      label: 'Our Mission',
      text: 'Translate ambitious business ideas into fast, resilient digital products that feel effortless to use and remain straightforward for internal teams to scale.',
    },
    {
      label: 'Our Vision',
      text: 'Be the long-term engineering partner modern companies trust when design craft, security posture, and architectural clarity matter equally.',
    },
    {
      label: 'Our Values',
      text: 'Clarity over jargon, honest scoping, clean maintainable code, accessible interfaces, and true accountability well beyond launch day.',
    },
    {
      label: 'Our Approach',
      text: 'Dedicated senior squads working in transparent weekly sprints—validating data models and interactive prototypes early before scaling delivery.',
    },
  ],
};

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'business',
    tag: 'Product Strategy',
    title: 'Business-focused development',
    desc: 'Every technical decision maps back to customer conversion, team efficiency, or revenue readiness—never technology for its own sake.',
    highlights: ['Conversion-first UX', 'KPI-aligned roadmaps', 'Lean MVP scoping'],
    image: whyBusinessImg,
    accent: '#2563EB',
  },
  {
    id: 'architecture',
    tag: 'Systems Design',
    title: 'Scalable architecture',
    desc: 'Modular APIs, clean relational modeling, and disciplined code structure engineered to handle growth without costly rewrites.',
    highlights: ['Multi-tenant SaaS ready', 'Indexed relational schemas', 'Zero-lock-in APIs'],
    image: whyArchImg,
    accent: '#4F46E5',
  },
  {
    id: 'communication',
    tag: 'Collaboration',
    title: 'Transparent communication',
    desc: 'Direct Slack/Teams access to the engineers and designers building your product, paired with weekly demos and live staging links.',
    highlights: ['Direct engineer access', 'Weekly Loom demos', 'Shared Linear / Jira boards'],
    image: studioWorkspaceImg,
    accent: '#0E7490',
  },
  {
    id: 'pm',
    tag: 'Execution',
    title: 'Dedicated project management',
    desc: 'Structured sprint milestones, clear acceptance criteria, and proactive dependency management across international time zones.',
    highlights: ['Predictable sprint cadence', 'Clear milestone sign-offs', 'Risk-first planning'],
    image: whyPmImg,
    accent: '#15803D',
  },
  {
    id: 'security',
    tag: 'Hardening',
    title: 'Secure development practices',
    desc: 'Input validation, least-privilege RBAC, encrypted secrets, peer code reviews, and dependency auditing built into every commit.',
    highlights: ['OWASP-aligned checks', 'Role-based permissions', 'Automated CI checks'],
    image: whySecurityImg,
    accent: '#4338CA',
  },
  {
    id: 'support',
    tag: 'Continuity',
    title: 'Long-term technical support',
    desc: 'Post-launch observability, iterative feature releases, dependency maintenance, and structured knowledge transfer to your team.',
    highlights: ['Uptime monitoring', 'SLA-backed retainers', 'Full technical docs'],
    image: heroAgencyImg,
    accent: '#1D4ED8',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    cadence: 'Week 1',
    summary:
      'We align on your product goals, target audience, operational constraints, and success criteria before writing a single line of code.',
    outputs: ['Stakeholder workshop', 'Scope brief', 'Technical feasibility notes'],
  },
  {
    number: '02',
    title: 'Research & Planning',
    cadence: 'Week 1–2',
    summary:
      'We translate discovery insights into user journeys, system architecture diagrams, database schemas, and a phased delivery roadmap.',
    outputs: ['Architecture blueprint', 'Feature prioritization', 'Milestone timeline'],
  },
  {
    number: '03',
    title: 'UI/UX Design',
    cadence: 'Week 2–4',
    summary:
      'Interactive Figma prototypes and a tailored design system establish visual clarity, mobile usability, and brand character early.',
    outputs: ['Wireframes & flows', 'Interactive prototype', 'Design token library'],
  },
  {
    number: '04',
    title: 'Development',
    cadence: 'Weekly Sprints',
    summary:
      'Senior engineers build frontend, backend, APIs, and integrations in focused weekly sprints with continuous staging previews.',
    outputs: ['Clean typed codebase', 'API & database layer', 'Staging review builds'],
  },
  {
    number: '05',
    title: 'Testing & Quality Assurance',
    cadence: 'Continuous + Pre-Release',
    summary:
      'Structured manual and automated testing across browsers, devices, edge cases, performance budgets, and security checks.',
    outputs: ['Cross-device QA sweep', 'Performance tuning', 'Security checklist'],
  },
  {
    number: '06',
    title: 'Deployment',
    cadence: 'Launch Week',
    summary:
      'Zero-downtime cloud release with CI/CD automation, SSL, backups, error tracking, and complete technical documentation.',
    outputs: ['Production launch', 'Monitoring & alerts', 'Team handover docs'],
  },
  {
    number: '07',
    title: 'Maintenance & Support',
    cadence: 'Ongoing',
    summary:
      'Ongoing care covering updates, feature iterations, performance reviews, and flexible capacity as your user base grows.',
    outputs: ['Proactive updates', 'Feature iterations', 'Priority engineering support'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'real-estate',
    name: 'Real Estate',
    description: 'Listing marketplaces, leasing CRMs, landlord portals, and interactive 360° virtual walkthroughs.',
    capabilities: ['Search & Matching', 'CRM Pipelines', '3D Tours'],
    image: propertyImg,
    accent: '#2563EB',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    description: 'Bespoke storefronts, subscription boxes, multi-currency checkouts, and inventory synchronization.',
    capabilities: ['Custom Storefronts', 'Subscriptions', 'Payments'],
    image: puregrowImg,
    accent: '#15803D',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Patient portals, appointment workflows, clinician dashboards, and privacy-conscious data tooling.',
    capabilities: ['Booking Systems', 'Portals', 'Workflow Automation'],
    image: studioWorkspaceImg,
    accent: '#0E7490',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Learning management platforms, interactive assessments, student progress dashboards, and cohort tools.',
    capabilities: ['LMS Platforms', 'Assessments', 'Virtual Classrooms'],
    image: virtualTourImg,
    accent: '#4F46E5',
  },
  {
    id: 'fintech',
    name: 'FinTech',
    description: 'Client onboarding portals, invoicing automation, payment orchestration, and financial reporting consoles.',
    capabilities: ['Payment Flows', 'KYC Portals', 'Reporting'],
    image: serviceSaasImg,
    accent: '#1D4ED8',
  },
  {
    id: 'logistics',
    name: 'Logistics',
    description: 'Dispatch consoles, fleet tracking apps, delivery scheduling, and real-time operational visibility.',
    capabilities: ['Live Tracking', 'Route Dispatch', 'Driver Apps'],
    image: taxiAppImg,
    accent: '#D97706',
  },
  {
    id: 'recruitment',
    name: 'Recruitment',
    description: 'Candidate screening workspaces, adaptive interview tooling, talent pipelines, and structured evaluations.',
    capabilities: ['AI Screening', 'ATS Sync', 'Review Rubrics'],
    image: aiInterviewImg,
    accent: '#7C3AED',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Management',
    description: 'Contractor compliance platforms, multi-site approvals, HR workflows, and executive dashboards.',
    capabilities: ['Compliance Ops', 'RBAC', 'Audit Logs'],
    image: serviceCrmImg,
    accent: '#0F4C81',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'How much does a website or custom application cost?',
    a: 'Every project is scoped transparently around features, design depth, integrations, and timeline. Focused marketing sites typically start from smaller fixed-scope engagements, while custom SaaS platforms, mobile apps, and CRM/ERP systems are quoted after a discovery call with a clear itemized breakdown.',
  },
  {
    q: 'How long does development take?',
    a: 'Custom marketing websites typically run 4–8 weeks. E-commerce builds and mobile applications usually take 6–14 weeks, while full custom SaaS or enterprise systems range from 10–20 weeks depending on integrations and approval cycles. You receive working staging previews from early sprints onward.',
  },
  {
    q: 'Do you provide ongoing maintenance and support?',
    a: 'Yes. After launch we offer flexible support retainers covering security updates, cloud monitoring, bug resolution, performance tuning, and incremental feature development—or a clean handover to your in-house team with full documentation.',
  },
  {
    q: 'Can you work with international clients across time zones?',
    a: 'Absolutely. We collaborate regularly with teams across the USA, UK, Canada, Australia, and Europe using overlapping review hours, clear written sprint updates, Loom walkthroughs, and shared project boards so decisions never stall.',
  },
  {
    q: 'Can you improve, redesign, or rescue an existing application?',
    a: 'Yes. We frequently start with a focused technical and UX audit of your existing codebase, identify high-impact performance or maintainability bottlenecks, and execute an incremental modernization plan without disrupting active users.',
  },
  {
    q: 'Do you offer dedicated developers or embedded product squads?',
    a: 'Yes. Companies with ongoing roadmaps can engage dedicated senior engineers, UI/UX designers, or a full-stack squad integrated directly into your Slack, Jira/Linear, and GitHub workflows.',
  },
];
