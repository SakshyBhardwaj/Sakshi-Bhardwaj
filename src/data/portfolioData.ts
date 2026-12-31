export type NavSectionId =
  | 'home'
  | 'playground'
  | 'about'
  | 'experience'
  | 'lab'
  | 'contact';

export type CaseStudyId = 'fennel' | 'neo' | 'ryanair' | 'ai-design-ops';

export interface CaseStudyMetric {
  label: string;
  value: string;
  context: string;
}

export interface CaseStudy {
  id: CaseStudyId;
  title: string;
  shortTitle?: string;
  featured?: boolean;
  isLocked?: boolean;
  tagline: string;
  cardBlurb: string;
  summary: string;
  role: string;
  timeline: string;
  domain: string;
  tags: string[];
  surfaceBg: string;
  surfaceBorder?: string;
  textColor: string;
  mutedTextColor: string;
  buttonBg: string;
  buttonHoverBg: string;
  challenge: string;
  researchInsights: string[];
  iaBefore: string[];
  iaAfter: string[];
  outcomes: CaseStudyMetric[];
  highlights: { title: string; detail: string }[];
}

export interface TimelineMilestone {
  year: string;
  role: string;
  scope: string;
  company: string;
  summary: string;
}

export interface IndustryShipCount {
  name: string;
  count: number;
  highlight: string;
}

export interface LeadershipRitual {
  id: string;
  title: string;
  cadence: string;
  detail: string;
}

export interface MentorStory {
  id: string;
  name: string;
  role: string;
  initials: string;
  accentBg: string;
  accentText: string;
  quote: string;
}

export interface AiExperiment {
  id:
    | 'critique-evals'
    | 'agentic-tokens'
    | 'voice-field-ux'
    | 'synthetic-research'
    | 'generative-guardrails';
  title: string;
  trendTag: string;
  shortDesc: string;
  managerLens: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  size: 'sm' | 'md' | 'lg';
  x: number;
  y: number;
  impactMetric: string;
}

export interface ExperienceSubRole {
  title: string;
  period: string;
}

export interface ExperienceCompany {
  id: string;
  company: string;
  isCurrent?: boolean;
  headlineRole: string;
  period: string;
  subRoles: ExperienceSubRole[];
  learned: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fennel',
    title: 'Fennel',
    tagline: 'AI Nutrition & Meal Companion · Strategy, Systems & Prototype',
    cardBlurb:
      'AI product design for a consumer health meal companion turning nutrition overload into one confident daily pick.',
    summary:
      'An AI UX design case study for a consumer health mobile companion that turns "what should I eat?" into one confident, personalised decision — built from UX research and product strategy to a WCAG-accessible design system and interactive prototype.',
    role: 'Design Lead · Strategy & Systems',
    timeline: 'July 2026 · 1 month',
    domain: 'Consumer Health & AI Guidance',
    tags: [
      'UX Research',
      'Product Strategy',
      'Design Systems',
      'AI Guidance',
      'UX Principles',
      'Prototyping',
      'Accessibility',
    ],
    surfaceBg: '#F4C9B2',
    surfaceBorder: '#E7B9A0',
    textColor: '#261F1C',
    mutedTextColor: '#54423A',
    buttonBg: '#231D1A',
    buttonHoverBg: '#362C28',
    challenge:
      'People who want to eat better face conflicting labels, generic diet advice, and heavy calorie trackers. Most abandon the habit before trusting a single recommendation.',
    researchInsights: [
      '72% want personalised diet suggestions anchored to weight, goals, and conditions.',
      '81% demand full ingredient visibility before adding a meal to cart.',
      '65% distrust generic "healthy" claims unless the reasoning is shown one tap away.',
    ],
    iaBefore: [
      'Disconnected food delivery apps with zero health-profile filtering',
      'Dense macro spreadsheets isolated from real meal ordering',
      'Zero explanation of why a dish fits PCOS or glycemic goals',
    ],
    iaAfter: [
      'Explainable single-answer recommendations ("Why this meal?")',
      'Profile-aware safety checks triggered before add-to-cart',
      'Unified Home, Plan, Assistant, Orders, and Health Profile flows',
    ],
    outcomes: [
      { label: 'Onboarding Target', value: '≥ 70%', context: 'HEART adoption benchmark' },
      { label: 'Time to Fitting Meal', value: '< 60s', context: 'open to meal added' },
      { label: 'Recommendation Trust', value: '≥ 4/5', context: 'post-order clarity rating' },
    ],
    highlights: [
      {
        title: 'Decide for Me, Show Me Why',
        detail:
          'Applies Hick’s law and progressive disclosure so users see one confident pick first, with medical-safe reasoning one tap away.',
      },
      {
        title: 'Tokens-First Governance',
        detail:
          'Full colour, type, WCAG 2.2 contrast checker, motion curves, and contribution cadence documented for cross-squad adoption.',
      },
    ],
  },
  {
    id: 'neo',
    title: 'Neo',
    tagline: 'Enterprise SaaS Employee Launchpad & Design System',
    cardBlurb:
      'Enterprise SaaS employee portal unifying 14 tools with scalable design systems and calm UX.',
    summary:
      'An enterprise SaaS internal portal unifying company apps, updates, and people through clear information architecture and semantic design tokens — cutting login chaos into one personalized launchpad.',
    role: 'Senior Product Designer',
    timeline: '6 months · 2023–2024',
    domain: 'Enterprise Workspace & Design Systems',
    tags: [
      'UX Research',
      'Information Architecture',
      'Design System',
      'UI Design',
      'Prototyping',
    ],
    surfaceBg: '#C9DFC5',
    surfaceBorder: '#B7D1B2',
    textColor: '#19241B',
    mutedTextColor: '#3E5241',
    buttonBg: '#172219',
    buttonHoverBg: '#253528',
    challenge:
      'Employees spent an average of 22 minutes daily hunting across 14 fragmented tools for payslips, IT tickets, townhall recordings, and team directories.',
    researchInsights: [
      'Analyzed 420 internal search logs to surface the top 12 daily intents.',
      'Ran card-sorting workshops with Engineering, HR, and Ops to flatten 60+ intranet links into 4 clear mental models.',
      'Designed a modular widget grid that adapts to role—new hires see onboarding milestones; managers see pending approvals.',
    ],
    iaBefore: [
      'Static SharePoint intranet with buried PDF handbooks',
      'Disconnected SSO bookmarks across browser folders',
      'Missed company announcements due to Slack channel fatigue',
    ],
    iaAfter: [
      'Command-K universal launcher for apps, people, and policies',
      'Role-adaptive bento cards for approvals, PTO, and team birthdays',
      'Curated weekly digest replacing 11 noisy announcement channels',
    ],
    outcomes: [
      { label: 'Tool-Switching Overhead', value: '-47%', context: 'measured via time-on-task diary' },
      { label: 'Weekly Portal Adoption', value: '96%', context: 'across 1,400+ employees' },
      { label: 'IT Ticket Resolution', value: '2.1x', context: 'faster with guided intake cards' },
    ],
    highlights: [
      {
        title: 'Personalized Morning Briefing',
        detail:
          'Opens with an understated contextual greeting, upcoming 1:1s, and a compact stack of unread priority updates.',
      },
      {
        title: 'Multi-Brand Token Architecture',
        detail:
          'Built on 48 semantic design tokens supporting seamless dark forest and warm paper surfaces across subsidiaries.',
      },
    ],
  },
  {
    id: 'ryanair',
    title: 'Ryanair UX',
    shortTitle: 'Ryanair',
    tagline: 'Cross-Platform Travel UX Redesign & Heuristic Audit · Web & iOS',
    cardBlurb:
      'Travel UX redesign and heuristic audit eliminating hidden airline booking friction.',
    summary:
      'Self-initiated travel UX redesign and heuristic audit of Ryanair web and iOS — mapping 14 friction points and rebuilding search, fare calendars, and checkout as interactive prototypes with €0.00 surprise fees.',
    role: 'Lead UX Researcher & Designer',
    timeline: 'Self-initiated · Web + iOS',
    domain: 'Travel & Aviation Editorial',
    tags: [
      'Heuristic Audit',
      'User Journey',
      'Web & iOS',
      'UI Design',
      'Prototyping',
      'App Store Research',
    ],
    surfaceBg: '#CFCBF4',
    surfaceBorder: '#BCB7E8',
    textColor: '#1E1D33',
    mutedTextColor: '#454266',
    buttonBg: '#1B1932',
    buttonHoverBg: '#2B284C',
    challenge:
      'Budget travellers face ghost filters, unreachable destinations, blind date calendars without fares, and aggressive upsell banners that erode trust before checkout.',
    researchInsights: [
      'Mapped 14 cross-platform Nielsen heuristic issues (6 desktop, 8 mobile) from arrival to checkout.',
      'Synthesized App Store reviews exposing forced seat fee anxiety, session timeouts, and hidden baggage tracking.',
      'Re-architected a 4-stage flow: Smart Search, Fare-First Calendar, Flight & Bag Clarity, and Zero-Surprise Checkout.',
    ],
    iaBefore: [
      'Filters vanish unless "Anywhere" mode is toggled; unreachable countries stay visible',
      'Desktop and mobile date pickers show zero daily prices until selection',
      'Promotional banners and static "0.00 EUR" footers overshadow the primary CTA',
    ],
    iaAfter: [
      'Dynamic airport route filtering with persistent search & price chips',
      'Lowest daily fare embedded inside every calendar cell with cheapest-day highlights',
      'Clear "Select outbound flight" prompt animating live itemised totals on tap',
    ],
    outcomes: [
      { label: 'Heuristic Issues Mapped', value: '14', context: '6 Web + 8 iOS friction points' },
      { label: 'Redesigned Stages', value: '4', context: 'Search to zero-surprise checkout' },
      { label: 'Surprise Fees in Concept', value: '€0.00', context: 'equal-weight free & paid choices' },
    ],
    highlights: [
      {
        title: 'Live Interactive Web & iOS Concepts',
        detail:
          'Built working desktop and iOS prototypes where only bookable destinations load and calendar fares update live totals.',
      },
      {
        title: 'Voice of the Customer Traceability',
        detail:
          'Tied every redesign decision directly to real App Store pain points around seat fees, codes, and baggage clarity.',
      },
    ],
  },
  {
    id: 'ai-design-ops',
    title: 'AI Design Ops',
    isLocked: true,
    tagline: 'Enterprise AI UX Workflows & Design Ops · Available Under NDA',
    cardBlurb:
      'Enterprise AI UX workflows and Design Ops governance shared privately under NDA on request.',
    summary:
      'This collection covers enterprise SaaS Design Ops, AI UX workflows, and governance systems led as acting Design Manager — protected under NDA. Request view-only access to receive a private copy after review.',
    role: 'Design Lead · Acting Design Manager',
    timeline: '2025–2026 · Org-Wide Initiative',
    domain: 'Design Management & AI Operations',
    tags: [
      'Design Management',
      'AI Workflows',
      'Design Ops',
      'Figma Make & MCP',
      'Team Enablement',
      'Governance',
    ],
    surfaceBg: '#D6DFEC',
    surfaceBorder: '#C3CFE2',
    textColor: '#1B2432',
    mutedTextColor: '#465366',
    buttonBg: '#162030',
    buttonHoverBg: '#24334A',
    challenge:
      'Across 3+ US enterprise client squads and 20 designers at Gemini Solutions, unstructured ad-hoc AI prompting caused component drift, inaccessible contrast overrides, and senior critique bottlenecks spent nitpicking spacing instead of strategy.',
    researchInsights: [
      'Audited 60+ weekly design reviews and found 44% of critique time was spent catching repeatable token, state, and WCAG issues.',
      'Shadowed PM–Design–Eng handoffs across 3 enterprise SaaS streams where static Figma frames slowed feasibility checks by 1.5 sprints.',
      'Designed an AI-assisted pipeline pairing bounded prototyping (Claude + Lovable) with Figma Make token parity and pre-critique LLM evals.',
    ],
    iaBefore: [
      'Ad-hoc AI prompts generating off-brand layouts disconnected from design tokens',
      'Weekly live critiques bogged down by manual WCAG contrast & edge-case checks',
      'PMs waiting 2 weeks for static click-throughs before validating complex workflows',
    ],
    iaAfter: [
      'Pre-critique AI Heuristic Evaluator catching contrast & token drift async',
      'Bounded Prompt-to-Prototype kits locked to enterprise Figma variable schemas',
      'Bi-weekly AI Craft Guilds elevating 20 ICs into systems-aware product thinkers',
    ],
    outcomes: [
      { label: 'Production Time Cut', value: '-35%', context: 'via token-bound AI prototyping' },
      { label: 'Revision Cycles Cut', value: '-20%', context: 'with async pre-critique evals' },
      { label: 'Designers Enabled', value: '20/20', context: 'adopted across 3+ US enterprise clients' },
    ],
    highlights: [
      {
        title: 'Critique Refocused on Product Outcomes',
        detail:
          'Automated token and accessibility checks freed live manager critiques to focus on user mental models, business metrics, and cross-squad alignment.',
      },
      {
        title: 'Human-in-the-Loop Governance Rubric',
        detail:
          'Established a clear 4-gate adoption model so teams think faster with AI while keeping user trust, editorial taste, and engineering feasibility human-owned.',
      },
    ],
  },
];

// Primary 3 showcase case studies on Home ("Latest work")
export const HOME_CASE_STUDIES = CASE_STUDIES.filter((c) =>
  ['fennel', 'neo', 'ryanair'].includes(c.id),
);

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2013',
    role: 'Graphic Designer',
    scope: 'Brand & Visual',
    company: 'Allied Market Research',
    summary: 'Visual assets, infographics, corporate rebrands & SEO uplift.',
  },
  {
    year: '2016',
    role: 'Art Director',
    scope: 'Brand & Specs',
    company: 'Curious Minds',
    summary: 'Directed 6+ brand/digital projects with sharp interaction specs.',
  },
  {
    year: '2019',
    role: 'Senior UI/UX',
    scope: 'Full UX Cycles',
    company: 'Spark Eighteen',
    summary: 'Owned mobile/tablet analytics, A/B flows, and +15% completion.',
  },
  {
    year: '2022',
    role: 'Lead Designer',
    scope: 'Mentor · 20 ICs',
    company: 'Gemini Solutions',
    summary: 'US enterprise SaaS, peer critique culture, and 35% faster systems.',
  },
  {
    year: 'Now',
    role: 'Design Manager Track',
    scope: 'AI Ops & Scale',
    company: 'Gemini Solutions',
    summary: 'Scaling critique rituals, AI design workflows, and craft.',
  },
];

export const INDUSTRY_BREAKDOWN: IndustryShipCount[] = [
  { name: 'Enterprise SaaS', count: 14, highlight: 'Internal launchpads & workflow ops' },
  { name: 'InsurTech & CRM', count: 9, highlight: 'Field-agent mobile & KYC systems' },
  { name: 'FinTech & Pay', count: 7, highlight: 'Merchant onboarding & risk analytics' },
  { name: 'Consumer Apps', count: 7, highlight: 'Wellness, travel & habit products' },
  { name: 'E-Commerce & Brand', count: 5, highlight: 'Fashion platforms & design systems' },
];

export const LEADERSHIP_RITUALS: LeadershipRitual[] = [
  {
    id: 'crit',
    title: 'Outcome-First Critiques',
    cadence: '2x weekly',
    detail: 'Structured reviews focused on user problem, edge cases, and cutting revisions 20%.',
  },
  {
    id: 'tokens',
    title: 'Design-Dev Token Sync',
    cadence: 'Bi-weekly',
    detail: 'Component libraries & Figma-to-code rituals cutting production time by 35%.',
  },
  {
    id: 'growth',
    title: 'IC Growth & Pairing',
    cadence: '1:1 weekly',
    detail: 'Mentoring 20 designers with tailored craft scorecards and peer review culture.',
  },
  {
    id: 'ai',
    title: 'AI Craft Guilds',
    cadence: 'Monthly',
    detail: 'Hands-on team labs with Claude, Lovable & Figma Make for smarter prototyping.',
  },
];

export const MENTOR_STORIES: MentorStory[] = [
  {
    id: 'm1',
    name: 'Ananya R.',
    role: 'Product Designer at FinStack',
    initials: 'AR',
    accentBg: '#E5E9FF',
    accentText: '#2F5BFF',
    quote: 'Sakshi helped me reframe my portfolio into clear storytelling—landed 3 offers in 6 weeks.',
  },
  {
    id: 'm2',
    name: 'Kabir M.',
    role: 'Associate Designer at HealthLoop',
    initials: 'KM',
    accentBg: '#EFE7D6',
    accentText: '#7D5A20',
    quote: 'Her critique on information hierarchy changed how I design dense B2B tables and forms.',
  },
  {
    id: 'm3',
    name: 'Meera S.',
    role: 'UX Designer at CloudNine',
    initials: 'MS',
    accentBg: '#DCEEE4',
    accentText: '#146B49',
    quote: 'Always generous and sharp. Our portfolio teardowns gave me real senior confidence.',
  },
  {
    id: 'm4',
    name: 'Rohan V.',
    role: 'UI Engineer & Designer',
    initials: 'RV',
    accentBg: '#F2E3DB',
    accentText: '#8C4327',
    quote: 'She bridges visual polish and product strategy effortlessly in every single review.',
  },
];

export const AI_EXPERIMENTS: AiExperiment[] = [
  {
    id: 'critique-evals',
    title: 'Design Critique Evals',
    trendTag: 'LLM-as-Judge · Design QA',
    shortDesc:
      'Automated async design review calibrated to your team’s heuristics, WCAG contrast, and token parity before live critique.',
    managerLens:
      'Frees senior designers and managers from nitpicking spacing/contrast so weekly critique focuses on strategy and user outcomes.',
    bgColor: '#D6DDFC',
    borderColor: '#BAC5F7',
    textColor: '#253154',
    size: 'md',
    x: 20,
    y: 33,
    impactMetric: '20% fewer revision cycles across 20 designers',
  },
  {
    id: 'agentic-tokens',
    title: 'Agentic Token Ops',
    trendTag: 'MCP · Design-to-Code',
    shortDesc:
      'Agentic workflow detecting Figma variable diffs, validating dark/light contrast pairs, and drafting clean PRs.',
    managerLens:
      'Eliminates design-engineering drift and gives a Design Manager real-time visibility into system adoption across repos.',
    bgColor: '#EBDCC0',
    borderColor: '#DEC9A3',
    textColor: '#4A3A1E',
    size: 'md',
    x: 77,
    y: 28,
    impactMetric: '35% faster component production time',
  },
  {
    id: 'generative-guardrails',
    title: 'Generative UI Guardrails',
    trendTag: 'Bounded GenUI · HITL',
    shortDesc:
      'Intent-driven interface composer that streams only vetted design-system components with deterministic safety checks.',
    managerLens:
      'Establishes governance patterns so AI-generated surfaces stay trustworthy, on-brand, and human-verified at high-stakes steps.',
    bgColor: '#C9DFD2',
    borderColor: '#B0CEBC',
    textColor: '#1E402E',
    size: 'lg',
    x: 48,
    y: 55,
    impactMetric: '100% schema-validated UI outputs',
  },
  {
    id: 'voice-field-ux',
    title: 'Voice-to-CRM Agent',
    trendTag: 'Ambient Multimodal UX',
    shortDesc:
      'One-handed voice capture turning noisy doorstep insurance agent notes into structured CRM tasks with human confirm.',
    managerLens:
      'Applies calm ambient AI directly to field workflows—replacing 12 manual form taps with a 6-second voice note.',
    bgColor: '#DFD2C7',
    borderColor: '#CDBCB0',
    textColor: '#46372C',
    size: 'md',
    x: 19,
    y: 78,
    impactMetric: '3.2x faster post-visit lead logging',
  },
  {
    id: 'synthetic-research',
    title: 'Synthetic Persona Lab',
    trendTag: 'AI Research Stress-Test',
    shortDesc:
      'Stress-testing early wireframes against accessibility, low-bandwidth, and edge-case cohorts prior to live testing.',
    managerLens:
      'Helps lean teams catch obvious friction before spending precious live user-research sessions on solvable usability bugs.',
    bgColor: '#EDE1C7',
    borderColor: '#DFCFAF',
    textColor: '#4D4025',
    size: 'md',
    x: 75,
    y: 79,
    impactMetric: '2.5x higher signal in live interviews',
  },
];

export const EXPERIENCE_COMPANIES: ExperienceCompany[] = [
  {
    id: 'gemini',
    company: 'Gemini Solutions Pvt Ltd',
    isCurrent: true,
    headlineRole: 'Lead UI/UX Designer',
    period: '2020 - Present',
    subRoles: [
      { title: 'Lead UI/UX Designer', period: 'Apr 2022 - Present' },
      { title: 'Senior Product Designer', period: 'Apr 2021 - Mar 2022' },
      { title: 'Product Designer', period: 'Jan 2020 - Mar 2021' },
    ],
    learned:
      'Led end-to-end UX and UI for a US-based architectural SaaS platform, reducing onboarding queries by 30%. Managed and mentored a team of 20 designers — running critique sessions, setting delivery standards, and instituting peer review culture that cut revision cycles by 20%. Built brand and communication design systems for 3+ US enterprise clients, with component libraries that cut production time by 35%.',
  },
  {
    id: 'spark-eighteen',
    company: 'Spark Eighteen',
    headlineRole: 'Senior UI/UX Designer',
    period: '2019',
    subRoles: [{ title: 'Senior UI/UX Designer', period: 'Jan 2019 - Dec 2019' }],
    learned:
      'Owned full UX cycles — user flows, wireframes, interactive prototypes, and A/B frameworks across tablet and mobile. Set up the first user engagement analytics strategy for mobile products. Task completion rates improved by 15%. Handoffs got 2 weeks faster per sprint.',
  },
  {
    id: 'digital-impressions',
    company: 'Digital Impressions',
    headlineRole: 'UI/UX Designer',
    period: 'July 2017 - Jan 2019',
    subRoles: [{ title: 'UI/UX Designer', period: 'July 2017 - Jan 2019' }],
    learned:
      'Designed end-to-end experiences across 10+ consumer products including fashion brands and e-commerce platforms. Built component-based design patterns that reduced inconsistency and accelerated team onboarding. Product launches drove measurable uplifts in user traffic.',
  },
  {
    id: 'curious-minds',
    company: 'Curious Minds',
    headlineRole: 'Art Director',
    period: '2016 - 2017',
    subRoles: [{ title: 'Art Director', period: '2016 - 2017' }],
    learned:
      'Led creative direction across 6+ brand and digital projects. Wrote detailed interaction behaviour specs that reduced engineering implementation errors by 25%. Every design decision had a rationale, and that habit has stayed with me.',
  },
  {
    id: 'allied-market',
    company: 'Allied Market Research',
    headlineRole: 'Graphic Designer',
    period: '2013 - 2015',
    subRoles: [{ title: 'Graphic Designer', period: 'Jul 2013 - Sep 2015' }],
    learned:
      'Crafted visual assets, infographics, web redesigns, and corporate rebrands for a research firm. Led a full visual refresh that contributed to a 2x increase in website engagement time, 30% drop in bounce rate, and a 15% improvement in organic SEO ranking.',
  },
];

export const CHANGELOG_RELEASES = [
  {
    tag: 'v16',
    status: 'deployed',
    date: 'Dec 2026',
    notes: [
      'Added hash deep links for every page, exact-link Share modal, and once-per-session welcome splash',
      'Aligned positioning to Product Design Leader (13+ years) with scannable leadership impact stats',
      'Grouped Live Apps separately on AI Playground and added direct NDA access request on AI Design Ops',
      'Updated About Me with 6-photo animated Polaroid GIF, Málaga 2026 pass, and touch-aware hints',
    ],
  },
  {
    tag: 'v15',
    status: 'deployed',
    date: 'Dec 2026',
    notes: [
      'Added full-page Fennel, Ryanair UX, and AI Design Ops case studies',
      'Aligned Experience timeline & Resume viewer with leadership impact',
      'Added Hakuna, Khaata & DesignDay Tools live showcases',
    ],
  },
  {
    tag: 'v14',
    status: 'archived',
    date: 'Nov 2026',
    notes: [
      'Launched Neo enterprise portal deep-dive storytelling',
      'Refined warm paper surface palette and serif/sans hierarchy',
      'Integrated YouTube API hover playback on About Me',
    ],
  },
];
