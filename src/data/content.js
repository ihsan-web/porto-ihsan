// Single source of truth for all portfolio content.
// Edit text, add Notion URLs, populate `details` for full detail pages,
// or append image entries to any item's `gallery` array here.

const emptyDetails = () => ({
  team: '',
  summaryTag: '',
  subtitleBadge: '',
  highlights: [], // [{ label, value, subtext?, color?: 'blue' | 'amber' | 'mint' | 'pink' }]
  overview: '',
  programsMonitored: [], // ['Program 1', ...]
  problemHeading: 'Problem',
  problem: '',
  modules: [], // [{ id, name, featureCount, description?, accent }]
  subEvents: [], // [{ id, number, name, accent }]
  flowEyebrow: 'Participant Journey',
  flowHeading: 'Event Flow',
  eventFlow: [], // ['Stage 1', 'Stage 2', 'Stage 3'] or [{ title, detail? }] — hidden when empty
  divisions: [], // [{ name, focus }] — hidden when empty
  integrationMap: [], // [{ from: 'Module A', to: 'Module B', data: 'Data sent' }]
  productThinkingEyebrow: 'Framing',
  productThinkingHeading: 'Product Thinking',
  productThinking: [], // [{ label: 'User', text: '...', color?: 'blue' | 'amber' | 'mint' }]
  userResearch: [], // [{ label: 'Target User', value: '...', color?: 'blue' | 'amber' | 'mint' | 'pink' }]
  beforeAfter: null, // { items: [{ aspect, before, after }], note?: '...' }
  approachHeading: 'My Approach',
  approach: [], // [{ step: '01', title?: 'Review', description: '...' }]
  myRole: '',
  funnel: null, // { summary, conversionLabel, stages: [{ label, count, percent, color }] }
  outcome: '', // Explicit outcome section for detail page (even when highlights exist)
  targetMarket: '', // Leave '' or '[ISI]' to keep hidden
  challengesDecisions: '', // Leave '' or '[ISI]' to keep hidden
  lessonsLearned: '', // Leave '' or '[ISI]' to keep hidden
  monitoring: null, // { stages: [...], bootcamps: [...], tracker: { title, rows: [...] } }
  tools: [],
  coverImage: null, // { src: '/images/cover.jpg', alt: '', caption: '' }
  sections: [], // [{ heading: 'Context', body: '...', bullets: ['...'] }]
  metrics: [], // [{ value: '60%', label: 'Higher participation', color: 'mint' }]
  links: [], // [{ label: 'Slide Deck', url: 'https://...' }]
})

const growthSkillGallery = [
  {
    src: '/images/growthskill-excel-bootcamp.jpg',
    title: 'Microsoft Excel Bootcamp',
    alt: 'GrowthSkill Microsoft Excel Bootcamp poster',
    caption: 'Microsoft Excel Bootcamp — From Beginner to Intermediate',
  },
  {
    src: '/images/growthskill-timeline-tracker.png',
    title: 'Timeline Tracker',
    alt: 'GrowthSkill timeline tracker spreadsheet',
    caption: 'December 2026 Timeline Tracker (PM, GD, SMM, CD)',
    preserveFullWidth: true,
  },
]

const growthSkillDetails = {
  ...emptyDetails(),
  team: '6 staff, 1 vice',
  summaryTag: '3 bootcamp products',
  overview:
    'I led the product team in developing 3 bootcamp products, starting from who each program is for and what learners should achieve, before deciding what to teach.',
  problem:
    "Bootcamps often followed the previous batch's material without clear audience segmentation, so there was no solid basis that the topics matched what learners needed.",
  approachHeading: 'My Approach',
  approach: [
    {
      step: '01',
      title: 'Review',
      description: 'Assessed previous material instead of reusing it as is.',
    },
    {
      step: '02',
      title: 'Research',
      description:
        'Combined market research, observation, and a user survey with 20-30 respondents, run together with my team.',
    },
    {
      step: '03',
      title: 'Define',
      description:
        'Set the target segment and learning outcomes for each program.',
    },
    {
      step: '04',
      title: 'Validate',
      description: "Checked that each bootcamp's topics matched its segment.",
    },
    {
      step: '05',
      title: 'Build',
      description:
        'Worked with mentors and the curriculum team to turn findings into learning materials.',
    },
    {
      step: '06',
      title: 'Monitor',
      description: 'Tracked timeline, milestones, and task progress.',
    },
  ],
  myRole:
    'Led a team of 7, set product direction for 3 bootcamps, and connected research findings with mentors and curriculum development.',
  monitoring: {
    heading: 'Monitoring',
    stages: ['Research', 'Define', 'Curriculum', 'Material'],
    // Fill `segment`, `learningOutcome`, and `completedStages` for each bootcamp as data becomes available.
    bootcamps: [
      {
        id: 'excel',
        name: 'Microsoft Excel',
        accent: 'emerald',
        segment: 'Beginner to Intermediate',
        learningOutcome:
          'Practical Excel skills from interface & basic tables, formulas and functions (SUM, AVERAGE, IF, COUNTIF, SUMIF), to intermediate features (Conditional Formatting, Data Validation, Remove Duplicates, Text to Columns, simple charts) for administrative and daily work.',
        completedStages: ['Research', 'Define', 'Curriculum'],
      },
      {
        id: 'social-media-management',
        name: 'Social Media Management',
        accent: 'cobalt',
        segment: '',
        learningOutcome: '',
        completedStages: [],
      },
      {
        id: 'business-development',
        name: 'Business Development',
        accent: 'amber',
        segment: '',
        learningOutcome: '',
        completedStages: [],
      },
    ],
    tracker: {
      title: 'December 2026 Task Tracker',
      picRoles: ['PM', 'GD', 'SMM', 'CD'],
      rows: [
        {
          deadline: '12/2/2026',
          todo: 'Bootcamp poster content brief',
          pic: 'PM',
          status: 'Done',
        },
        {
          deadline: '12/9/2026',
          todo: 'Bootcamp poster design',
          pic: 'GD',
          status: 'Done',
        },
        {
          deadline: '12/9/2026',
          todo: 'Brief & request for registration form header, attendance header, VBG, and IG feeds',
          pic: 'SMM',
          status: 'On Progress',
        },
        {
          deadline: '12/2/2026',
          todo: 'Guidebook design brief',
          pic: 'PM',
          status: 'Done',
        },
        {
          deadline: '12/9/2026',
          todo: 'Create guidebook',
          pic: 'GD',
          status: 'On Progress',
        },
        {
          deadline: '12/13/2026',
          todo: 'Bootcamp registration form',
          pic: 'PM',
          status: 'On Progress',
        },
        {
          deadline: '12/16/2026',
          todo: 'Participant attendance form',
          pic: 'PM',
          status: '',
        },
        {
          deadline: '12/16/2026',
          todo: 'Google Classroom setup for each bootcamp',
          pic: 'PM',
          status: '',
        },
        {
          deadline: '12/16/2026',
          todo: '10 Pre-Test & 10 Post-Test questions',
          pic: 'CD',
          status: '',
        },
        {
          deadline: '12/16/2026',
          todo: 'Brief & request for participant certificates',
          pic: 'GD',
          status: '',
        },
        {
          deadline: '12/9/2026',
          todo: 'Create WhatsApp groups for each class',
          pic: 'PM',
          status: '',
        },
        {
          deadline: '12/10-16/2026',
          todo: 'Open bootcamp registration',
          pic: 'SMM',
          status: '',
        },
        {
          deadline: '12/18/2026',
          todo: 'Bootcamp welcoming party',
          pic: 'PM',
          status: '',
        },
        {
          deadline: '12/20/2026',
          todo: 'Bootcamp farewell party',
          pic: 'PM',
          status: '',
        },
      ],
    },
  },
}

const pusatKarirGallery = [
  {
    src: '/images/pusat-karir-tracker.png',
    title: 'Project Tracker',
    alt: 'Pusat Karir UIN Jakarta project tracker spreadsheet',
    caption: 'Tracking tasks and progress across programs',
    preserveFullWidth: true,
  },
  {
    src: '/images/pusat-karir-timeline.png',
    title: 'Timeline',
    alt: 'Pusat Karir UIN Jakarta program timeline calendar',
    caption: 'Planning milestones from preparation to delivery',
    preserveFullWidth: true,
  },
  {
    src: '/images/pusat-karir-team.jpg',
    title: 'Team',
    alt: 'Pusat Karir UIN Jakarta Internship Season 10 team photo',
    caption: 'The team behind the programs',
    preserveFullWidth: true,
  },
]

const pusatKarirDetails = {
  ...emptyDetails(),
  subtitleBadge: 'Internship Season 10',
  team: '41 Staff + 5 Leaders',
  highlights: [
    {
      label: 'Team',
      value: '41 Staff + 5 Leaders',
      subtext: 'under my direction',
      color: 'blue',
    },
    {
      label: 'Portfolio',
      value: '7 Programs Monitored',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Impact',
      value: '+60% Participation',
      subtext: 'vs previous season, 4.7/5 satisfaction',
      color: 'mint',
    },
  ],
  overview:
    'I rethought how our career programs were packaged, starting from who each program was for, then led the team that delivered them.',
  programsMonitored: [
    'Growth Buddy 1',
    'Persami 1-6',
    'Pekan Konseling',
    'Company Visit',
    'Career Compass Expo',
    'Growth Buddy 2',
    'Open Recruitment Intern Season 11',
  ],
  problem:
    'Events were attended mostly by the interns themselves. The programs were not reaching the wider student audience they could serve.',
  productThinking: [
    {
      label: 'User',
      text: 'Students beyond the internship team.',
      color: 'blue',
    },
    {
      label: 'Insight',
      text: 'Each program needed a clear audience and a reason to join.',
      color: 'amber',
    },
    {
      label: 'Solution',
      text: 'Repackage every program around a defined segment and goal.',
      color: 'mint',
    },
  ],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Identified the gap between intended and actual audience.',
    },
    {
      step: '02',
      description: 'Defined the target audience and segment for each program.',
    },
    {
      step: '03',
      description: 'Repackaged each program to fit that segment.',
    },
    {
      step: '04',
      description: 'Built project frameworks, execution plans, and workflows.',
    },
    {
      step: '05',
      description: 'Coordinated divisions with clear task ownership.',
    },
    {
      step: '06',
      description: 'Monitored milestones and resolved bottlenecks.',
    },
  ],
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  challengesDecisions: '',
  lessonsLearned: '',
}

const integratedEnterpriseGallery = [
  {
    src: '/images/ies-jira-kanban.jpg',
    title: 'Jira Kanban',
    alt: 'Integrated Enterprise System Jira Kanban board',
    caption: 'Tracking progress and cross-module dependencies',
    preserveFullWidth: true,
  },
  {
    src: '/images/ies-jira-timeline.jpg',
    title: 'Jira Module Timeline',
    alt: 'Integrated Enterprise System module planning timeline in Jira',
    caption: 'Planning feature and design analysis across all 5 modules',
    preserveFullWidth: true,
  },
  // Ready-to-fill gallery slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'System screens',
    alt: 'Integrated Enterprise System screens',
    caption: 'The integrated modules',
  },
  {
    src: '',
    title: 'Flow diagram',
    alt: 'Cross-module integration flow diagram',
    caption: 'How the modules connect',
    preserveFullWidth: true,
  },
  {
    src: '',
    title: 'Team',
    alt: 'Integrated Enterprise System team',
    caption: 'Analysts, designers, and programmers',
  },
]

const integratedEnterpriseDetails = {
  ...emptyDetails(),
  team: '3 Teams (Programmer, Analyst, Designer)',
  highlights: [
    {
      label: 'Product',
      value: '5 Integrated Modules',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Team',
      value: '3 Teams',
      subtext: 'Programmer, Analyst, Designer',
      color: 'blue',
    },
    {
      label: 'Quality',
      value: 'All Features Passed Testing',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    'I led an integrated enterprise system from idea to tested product: defining what each module needed, how the modules connect, and aligning analysts, designers, and programmers around one plan.',
  problemHeading: 'Challenge',
  problem:
    'Five interdependent business processes had to work as one system, so features and data flow needed to be clear before and during development.',
  // Fill each module's `description` when ready; empty or '[ISI]' stays hidden.
  modules: [
    {
      id: 'production',
      number: '01',
      name: 'Production',
      featureCount: '9-10 features',
      description: '',
      accent: 'amber',
    },
    {
      id: 'purchasing',
      number: '02',
      name: 'Purchasing',
      featureCount: '9-10 features',
      description: '',
      accent: 'cobalt',
    },
    {
      id: 'inventory-management',
      number: '03',
      name: 'Inventory Management',
      featureCount: '9-10 features',
      description: '',
      accent: 'emerald',
    },
    {
      id: 'sales-marketing',
      number: '04',
      name: 'Sales & Marketing',
      featureCount: '9-10 features',
      description: '',
      accent: 'rose',
    },
    {
      id: 'finance',
      number: '05',
      name: 'Finance',
      featureCount: '9-10 features',
      description: '',
      accent: 'charcoal',
    },
  ],
  // Add real cross-module data flows when ready, e.g.:
  // { from: 'Sales & Marketing', to: 'Production', data: 'Confirmed customer orders' }
  // Automatically hidden while empty.
  integrationMap: [],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Mapped each business process.',
    },
    {
      step: '02',
      description: 'Defined requirements and features for every module.',
    },
    {
      step: '03',
      description: 'Identified the dependencies that connect the modules.',
    },
    {
      step: '04',
      description: 'Communicated the product idea to all three teams.',
    },
    {
      step: '05',
      description:
        'Coordinated work and tracked progress on a Jira Kanban board.',
    },
    {
      step: '06',
      description: 'Followed through until all features passed testing.',
    },
  ],
  outcome: 'An integrated system of 5 modules with all features passing testing.',
}

const careerCompassExpoGallery = [
  {
    src: '/images/cce-attendance-report.png',
    title: 'Attendance Report',
    alt: 'Career Compass Expo participant attendance report showing 1,032 registrants and 712 attendees (68.99%)',
    caption:
      '1,032 registrants and 712 attendees (68.99%) across Job Fair, Career Preparation, and Walk-in Interview',
    preserveFullWidth: true,
  },
  {
    src: '/images/cce-timeline.png',
    title: 'Timeline',
    alt: 'Career Compass Expo preparation and launch timeline spreadsheet',
    caption: 'Registration timing, promotional rollout, and milestone planning',
    preserveFullWidth: true,
  },
  {
    src: '/images/cce-jobdesk-tracker.png',
    title: 'Core Team & Jobdesc Tracker',
    alt: 'Career Compass Expo core team task tracker across divisions',
    caption:
      'Division task ownership and event-day execution tracking across PM, PR, ADM, DS, and SMC',
    preserveFullWidth: true,
  },
  // Ready-to-fill slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Poster / Campaign',
    alt: 'Career Compass Expo 2025 promotional poster and campaign',
    caption: 'Event narrative and promotional campaign',
  },
  {
    src: '',
    title: 'Event Day',
    alt: 'Career Compass Expo 2025 event day',
    caption: 'On-site execution across sub-events',
  },
  {
    src: '',
    title: 'Team',
    alt: 'Career Compass Expo 2025 organizing team',
    caption: 'The team behind Career Compass Expo 2025',
  },
]

const careerCompassExpoDetails = {
  ...emptyDetails(),
  highlights: [
    {
      label: 'Demand',
      value: '1,032 Registrants',
      subtext: '',
      color: 'blue',
    },
    {
      label: 'Turnout',
      value: '712 Attendees',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Conversion',
      value: '68.99% Attendance Rate',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    'I designed the expo as one end-to-end experience: first how the event should run and how participants would move through it, then the narrative and registration timing that would bring the right audience in.',
  problemHeading: 'Challenge',
  problem:
    'Job Fair, Career Preparation, and Walk-in Interview had to work as one coherent journey, and the promise made in promotion had to match what participants would experience at the event.',
  subEvents: [
    {
      id: 'job-fair',
      number: '01',
      name: 'Job Fair',
      accent: 'amber',
    },
    {
      id: 'career-preparation',
      number: '02',
      name: 'Career Preparation',
      accent: 'cobalt',
    },
    {
      id: 'walk-in-interview',
      number: '03',
      name: 'Walk-in Interview',
      accent: 'emerald',
    },
  ],
  productThinkingEyebrow: 'Strategy',
  productThinkingHeading: 'Product Decisions',
  productThinking: [
    {
      label: 'Experience First',
      text: 'Designed the event flow before writing any campaign message.',
      color: 'blue',
    },
    {
      label: 'Narrative From the Experience',
      text: 'Built the story around what participants would actually go through and gain.',
      color: 'amber',
    },
    {
      label: 'Launch Timing',
      text: 'Set the registration opening to fit the target market.',
      color: 'mint',
    },
  ],
  // Add ordered participant journey steps when ready, e.g. ['Registration', 'Check-in', ...]. Hidden while empty.
  eventFlow: [],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Identified the target audience.',
    },
    {
      step: '02',
      description:
        'Defined how the event should run across its three sub-events.',
    },
    {
      step: '03',
      description: 'Designed the event flow and the participant journey.',
    },
    {
      step: '04',
      description: 'Turned that flow into a clear event narrative.',
    },
    {
      step: '05',
      description: 'Planned registration opening and promotion timing.',
    },
    {
      step: '06',
      description: 'Managed preparation and execution end to end.',
    },
  ],
  funnel: {
    summary: '1,032 registered > 712 attended (68.99%)',
    conversionLabel: '68.99% Attendance Rate',
    stages: [
      {
        label: 'Registered',
        count: '1,032',
        percent: 100,
        color: 'blue',
      },
      {
        label: 'Attended',
        count: '712',
        percent: 68.99,
        color: 'mint',
      },
    ],
  },
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

const trainingCampGallery = [
  {
    src: '/images/tc-research-blueprint.png',
    title: 'Research & Blueprint',
    alt: 'Training Camp 2025 background research, value proposition, and target participant planning sheet',
    caption:
      'Background research, value proposition, and target participant definition',
    preserveFullWidth: true,
  },
  {
    src: '/images/tc-timeline.png',
    title: 'General Timeline',
    alt: 'Training Camp 2025 general timeline from October to December 2025',
    caption:
      'Coordinating milestones across 5 divisions from October to December 2025',
    preserveFullWidth: true,
  },
  {
    src: '/images/tc-team-participants.jpg',
    title: 'Session & Team',
    alt: 'Training Camp 2025 participants and organizing team group photo',
    caption: '120 participants and the organizing team behind Training Camp 2025',
    preserveFullWidth: true,
  },
  // Ready-to-fill slot (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Promotion Materials',
    alt: 'Training Camp 2025 promotion materials',
    caption: 'Rebranded marketing campaign materials',
  },
]

const trainingCampDetails = {
  ...emptyDetails(),
  team: '47 Staff across 5 divisions',
  highlights: [
    {
      label: 'Team',
      value: '47 Staff',
      subtext: 'across 5 divisions',
      color: 'blue',
    },
    {
      label: 'Turnout',
      value: '120 Participants',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Shift',
      value: 'Rebranded',
      subtext: 'from cadre event to soft skills program',
      color: 'mint',
    },
  ],
  overview:
    'I led a research-based redesign of Training Camp, turning a routine cadre event into a soft skills program built around what new students need to grow.',
  problemHeading: 'Problem',
  problem:
    'Training Camp was seen as a basic cadre event and a certificate requirement for student organizations, with little clear value for personal growth.',
  // Items with empty `value` or '[ISI]' stay hidden automatically.
  userResearch: [
    {
      label: 'Target User',
      value: 'New students.',
      color: 'blue',
    },
    {
      label: 'Question',
      value: 'What do they need to upgrade themselves?',
      color: 'amber',
    },
    {
      label: 'Method',
      value: '',
      color: 'mint',
    },
    {
      label: 'Key Findings',
      value: '',
      color: 'pink',
    },
  ],
  beforeAfter: {
    items: [
      {
        aspect: 'Positioning',
        before: 'Certificate requirement',
        after: 'Soft skills development',
      },
      {
        aspect: 'Content',
        before: 'Routine cadre agenda',
        after: 'Redesigned around student needs',
      },
      {
        aspect: 'Marketing',
        before: 'Organizational obligation',
        after: 'Relevant to any student',
      },
    ],
    note: 'Organizational certificate was retained.',
  },
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: "Researched new students' needs.",
    },
    {
      step: '02',
      description: "Redefined the event's value around soft skills.",
    },
    {
      step: '03',
      description: 'Redesigned the content and how it was delivered.',
    },
    {
      step: '04',
      description: 'Reshaped the marketing message.',
    },
    {
      step: '05',
      description:
        'Coordinated 47 staff across 5 divisions with clear roles and workflows.',
    },
  ],
  outcome: '120 participants with positive feedback.',
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

const himsiGallery = [
  {
    src: '/images/himsi-team.jpg',
    title: 'Team Photo',
    alt: 'HIMSI leadership and members group photo in auditorium',
    caption: 'HIMSI leadership and members across divisions',
    preserveFullWidth: true,
  },
  {
    src: '/images/himsi-vice-chairman.jpg',
    title: 'Vice Chairman · HIMSI',
    alt: 'Ihsan Ramadhan in HIMSI uniform',
    caption: 'Serving as Vice Chairman of Himpunan Mahasiswa Sistem Informasi (HIMSI)',
  },
  // Ready-to-fill slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Organization Structure',
    alt: 'HIMSI organization structure chart',
    caption: 'Cross-division leadership and reporting structure',
    preserveFullWidth: true,
  },
  {
    src: '',
    title: 'Work Program Timeline',
    alt: 'HIMSI work program timeline',
    caption: 'Annual work program milestones across divisions',
    preserveFullWidth: true,
  },
]

const himsiDetails = {
  ...emptyDetails(),
  team: '70 People',
  highlights: [
    {
      label: 'Team',
      value: '70 People',
      subtext: '',
      color: 'blue',
    },
    {
      label: 'Focus',
      value: 'Vision to Impact',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Role',
      value: 'Cross-Division Alignment',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    "As Vice Chairman, I connect HIMSI's vision with what each division actually does, so programs move in one direction.",
  problemHeading: 'Challenge',
  problem:
    'With several divisions running their own programs, each needed to stay aligned with the vision set from the start.',
  flowEyebrow: 'Operating Model',
  flowHeading: 'Alignment Flow',
  eventFlow: [
    'Vision',
    'Intended Impact',
    'Division Direction',
    'Programs',
    'Monitoring',
  ],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: "Defined the impact HIMSI's vision should create.",
    },
    {
      step: '02',
      description:
        'Set direction, roles, priorities, and expected outcomes per division.',
    },
    {
      step: '03',
      description: 'Monitored program quality and progress.',
    },
    {
      step: '04',
      description: 'Identified gaps and programs drifting from the vision.',
    },
    {
      step: '05',
      description: 'Resolved operational challenges with division leaders.',
    },
  ],
  // Add divisions when ready, e.g. [{ name: 'PSDM', focus: '...' }]. Hidden while empty.
  divisions: [],
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

const pbakGallery = [
  {
    src: '/images/pbak-communication-timeline.png',
    title: 'Communication Timeline',
    alt: 'PBAK Information System 2025 Public Relations task and communication timeline spreadsheet',
    caption:
      'Task delegation and communication workflow tracker across the Public Relations team',
    preserveFullWidth: true,
  },
  // Ready-to-fill slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Information Posts',
    alt: 'PBAK Information System 2025 orientation information posts',
    caption: 'Orientation announcements and guidance posts for new students',
  },
  {
    src: '',
    title: 'Team Photo',
    alt: 'PBAK Information System 2025 Public Relations team',
    caption: 'The Public Relations team behind PBAK Information System 2025',
  },
]

const pbakDetails = {
  ...emptyDetails(),
  team: '7 Staff',
  highlights: [
    {
      label: 'Team',
      value: '7 Staff',
      subtext: '',
      color: 'blue',
    },
    {
      label: 'Audience',
      value: '160+ New Students',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Scope',
      value: 'End-to-End Communication',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    'As Head of Public Relations, I managed how orientation information reached new students, from planning the communication to coordinating the team that delivered it.',
  problemHeading: 'Challenge',
  problem:
    'More than 160 new students needed essential guidance that was accurate and easy to follow.',
  flowEyebrow: 'Workflow',
  flowHeading: 'Communication Flow',
  // Add ordered stages when ready, e.g. ['Info Source', 'PR Team', 'Channels', 'New Students']. Hidden while empty.
  eventFlow: [],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Planned the communication strategy for new students.',
    },
    {
      step: '02',
      description:
        'Defined and delegated job descriptions for each team member.',
    },
    {
      step: '03',
      description: 'Managed the communication workflow end to end.',
    },
    {
      step: '04',
      description:
        'Ensured information was disseminated accurately and efficiently.',
    },
    {
      step: '05',
      description: 'Kept the team coordinated and tasks on track.',
    },
  ],
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

const meetUpGallery = [
  {
    src: '/images/meetup-outreach-tracker.png',
    title: 'Outreach Timeline & Jobdesc',
    alt: 'MEET UP 16.0 Public Relations pre-event task and outreach tracker',
    caption:
      'Pre-event task delegation and outreach tracking across the 6-person Public Relations team',
    preserveFullWidth: true,
  },
  {
    src: '/images/meetup-marketing-materials.png',
    title: 'Marketing Materials',
    alt: 'MEET UP 16.0 registration open and pre-event broadcast copy',
    caption:
      'Targeted broadcast messaging for open registration and pre-event reminders',
    preserveFullWidth: true,
  },
  // Ready-to-fill slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Event Day',
    alt: 'MEET UP 16.0 event day',
    caption: 'MEET UP 16.0 event day documentation',
  },
  {
    src: '',
    title: 'Team',
    alt: 'MEET UP 16.0 Public Relations team',
    caption: 'The Public Relations team behind MEET UP 16.0',
  },
]

const meetUpDetails = {
  ...emptyDetails(),
  team: '6 Staff',
  highlights: [
    {
      label: 'Team',
      value: '6 Staff',
      subtext: '',
      color: 'blue',
    },
    {
      label: 'Turnout',
      value: '150 Participants',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Segments',
      value: '90 Freshmen + 60 Seniors',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    'As Head of Public Relations, I led the communication and marketing strategy for MEET UP 16.0, treating freshmen and senior students as distinct audiences.',
  problemHeading: 'Challenge',
  problem:
    'The event needed to be visible and relevant to students at different stages of their studies.',
  // Fill `text` with messaging & channels for each segment when ready; empty or '[ISI]' stays hidden.
  productThinkingEyebrow: 'Segmentation',
  productThinkingHeading: 'Audience Strategy',
  productThinking: [
    {
      label: 'Freshmen',
      text: '',
      color: 'blue',
    },
    {
      label: 'Senior Students',
      text: '',
      color: 'amber',
    },
  ],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Identified the target student segments.',
    },
    {
      step: '02',
      description: 'Designed targeted marketing initiatives.',
    },
    {
      step: '03',
      description: 'Managed the outreach workflow.',
    },
    {
      step: '04',
      description: 'Coordinated the team and its tasks.',
    },
    {
      step: '05',
      description: 'Drove registration and participation.',
    },
  ],
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

const hecGallery = [
  {
    src: '/images/hec-competition-day.jpg',
    title: 'Competition Day & Participants',
    alt: 'HIMSI E-Sport Competition offline venue with 190+ participants competing',
    caption:
      '190+ participants competing at the first offline, open-to-public HIMSI E-Sport Competition',
    preserveFullWidth: true,
  },
  {
    src: '/images/hec-pr-tracker.png',
    title: 'PR Tracker & Outreach Timeline',
    alt: 'HIMSI E-Sport Competition Public Relations outreach and promotion timeline spreadsheet',
    caption:
      'General PR timeline covering sponsor outreach, promotion rollout, and community blasting',
    preserveFullWidth: true,
  },
  // Ready-to-fill slots (automatically hidden while `src` is empty):
  {
    src: '',
    title: 'Promotion Poster',
    alt: 'HIMSI E-Sport Competition promotional poster',
    caption: 'Promotional materials for the first open-to-public offline HEC',
  },
  {
    src: '',
    title: 'Team',
    alt: 'HIMSI E-Sport Competition Public Relations team',
    caption: 'The Public Relations team behind HIMSI E-Sport Competition',
  },
]

const hecDetails = {
  ...emptyDetails(),
  highlights: [
    {
      label: 'Turnout',
      value: '190+ Participants',
      subtext: '',
      color: 'blue',
    },
    {
      label: 'Milestone',
      value: 'First Offline HEC',
      subtext: '',
      color: 'amber',
    },
    {
      label: 'Reach',
      value: 'First Open to Public',
      subtext: '',
      color: 'mint',
    },
  ],
  overview:
    'As Head of Public Relations, I led how HEC reached a new audience when it moved to an offline event that was open to the public for the first time.',
  problemHeading: 'Challenge',
  problem:
    'With a new format and a wider audience, the event needed a clear target market before any promotion could work.',
  productThinkingEyebrow: 'Strategy',
  productThinkingHeading: 'Product Decisions',
  productThinking: [
    {
      label: 'Target Market',
      text: 'Defined who the competition was for.',
      color: 'blue',
    },
    {
      label: 'Outreach',
      text: 'Matched the marketing tactics to that audience.',
      color: 'amber',
    },
  ],
  approachHeading: 'What I Did',
  approach: [
    {
      step: '01',
      description: 'Defined the target market.',
    },
    {
      step: '02',
      description: 'Planned the marketing and recruitment strategy.',
    },
    {
      step: '03',
      description: 'Delegated job descriptions to the team.',
    },
    {
      step: '04',
      description: 'Managed outreach and the communication workflow.',
    },
    {
      step: '05',
      description: 'Coordinated the team through participant recruitment.',
    },
  ],
  // Replace '' with target market details & rationale when ready; empty or '[ISI]' stays hidden.
  targetMarket: '',
  // Replace '' with real content when ready; empty or '[ISI]' stays hidden.
  lessonsLearned: '',
}

export const content = {
  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'organization', label: 'Organization' },
    { id: 'skills', label: 'Skills' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    name: 'Ihsan Ramadhan',
    headline: 'Aspiring Product Manager',
    subheadline:
      'Information Systems student who turns user and audience insights into programs and products.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download CV',
      href: '/cv.pdf',
    },
    photo: {
      src: '/photo.jpg',
      alt: 'Ihsan Ramadhan',
    },
    photoBubbles: [
      { text: 'Bachelor of Information Systems', tone: 'blue' },
      { text: 'Vice Chairman · HIMSI', tone: 'mint' },
      { text: 'Head of Product Management · GrowthSkill', tone: 'amber' },
      { text: 'Head of Project Management · Pusat Karir', tone: 'cobalt' },
      { text: 'Product Management Enthusiast', tone: 'pink' },
      { text: '3 Bootcamp Products Built', tone: 'cream' },
      { text: '5 Integrated Enterprise System Modules', tone: 'blue' },
      { text: 'Led 47 Staff · +60% Participation', tone: 'emerald' },
      { text: '1,032 Registrants · 712 Attendees (68.99%)', tone: 'charcoal' },
    ],
    // Rarely shown secret bubble around the photo (clicks jump to Contact)
    rarePhotoBubble: {
      text: 'psst... looking for a PM internship!',
      tone: 'rare',
    },
  },

  about: {
    heading: 'About',
    body: 'Fifth-semester Information Systems student at UIN Syarif Hidayatullah Jakarta and Vice Chairman of HIMSI. Experienced in leading teams, coordinating projects, and monitoring program progress, with an interest in building a career in Product Management.',
  },

  projects: {
    heading: 'Projects',
    items: [
      {
        id: 'bootcamp-product-development',
        number: '01',
        title: 'Bootcamp Product Development',
        organization: 'GrowthSkill',
        period: 'Sep - Dec 2026',
        badge: '',
        role: 'Head of Product Management',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Develop bootcamps that match the needs of each target segment.',
        whatIDid:
          'Led 6 staff and 1 vice; defined target segments and learning outcomes before curriculum design; ran observations and surveyed 20-30 respondents with the team; worked with mentors and the curriculum team.',
        outcome: '3 bootcamp products.',
        idea: '',
        caseStudy: null,
        gallery: growthSkillGallery,
        details: growthSkillDetails,
        theme: 'charcoal',
      },
      {
        id: 'integrated-enterprise-system',
        number: '02',
        title: 'Integrated Enterprise System',
        organization: '',
        period: 'Mar - Jun 2026',
        badge: '',
        role: 'Project Manager',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Build 5 interdependent modules: Production, Purchasing, Inventory, Sales & Marketing, Finance.',
        whatIDid:
          'Defined requirements and 9-10 features per module based on business processes; managed a Jira Kanban board and cross-module dependencies.',
        outcome: 'All features passed testing.',
        idea: '',
        caseStudy: null,
        gallery: integratedEnterpriseGallery,
        details: integratedEnterpriseDetails,
        theme: 'amber',
      },
      {
        id: 'career-compass-expo-2025',
        number: '03',
        title: 'Career Compass Expo 2025',
        organization: 'Pusat Karir UIN Jakarta',
        period: '',
        badge: '',
        role: 'Project Manager',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Design an expo experience that draws the right audience and connects Job Fair, Career Preparation, and Walk-in Interview.',
        whatIDid:
          'I designed the event flow across three sub-events, built the narrative and registration timing around it, and managed 4+ months of preparation through execution with 28 company partners.',
        outcome: '1,032 registrants, 712 attendees (68.99% attendance rate).',
        idea: '',
        caseStudy: null,
        gallery: careerCompassExpoGallery,
        details: careerCompassExpoDetails,
        theme: 'emerald',
      },
      {
        id: 'training-camp-2025',
        number: '04',
        title: 'Training Camp 2025',
        organization: '',
        period: 'Oct - Dec 2025',
        badge: '',
        role: 'Project Officer',
        problemOrGoalLabel: 'Problem',
        problemOrGoal:
          'Seen as merely a certificate requirement for student organizations.',
        whatIDid:
          'Repositioned it as soft skills training for any student; coordinated 47 staff across 5 divisions.',
        outcome: '120 participants with positive feedback.',
        idea: '',
        caseStudy: null,
        gallery: trainingCampGallery,
        details: trainingCampDetails,
        theme: 'rose',
      },
      {
        id: 'pbak-information-system-2025',
        number: '05',
        title: 'PBAK Information System 2025',
        organization: '',
        period: '',
        badge: '',
        role: 'Head of Public Relations',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Make sure every new student gets clear and accurate orientation information.',
        whatIDid:
          'I led a team of 7 to plan and run the communication strategy for 160+ new students, from task delegation to information delivery.',
        outcome: '',
        idea: '',
        caseStudy: null,
        gallery: pbakGallery,
        details: pbakDetails,
        theme: 'cobalt',
      },
      {
        id: 'meet-up-16',
        number: '06',
        title: 'MEET UP 16.0',
        organization: '',
        period: '',
        badge: '',
        role: 'Head of Public Relations',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Increase event visibility and drive participation across student segments.',
        whatIDid:
          'I led a team of 6 to design targeted marketing and manage outreach, bringing in 90 freshmen and 60 senior students.',
        outcome: '150 participants (90 freshmen, 60 senior students).',
        idea: '',
        caseStudy: null,
        gallery: meetUpGallery,
        details: meetUpDetails,
        theme: 'paper',
      },
      {
        id: 'himsi-esport-competition',
        number: '07',
        title: 'HIMSI E-Sport Competition (HEC)',
        organization: '',
        period: '',
        badge: '',
        role: 'Head of Public Relations',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Open HEC to the public through its first offline edition.',
        whatIDid:
          'I defined the right target market and led the marketing, outreach, and recruitment strategy for the first offline, open-to-public HEC.',
        outcome: '190+ participants.',
        idea: '',
        caseStudy: null,
        gallery: hecGallery,
        details: hecDetails,
        theme: 'charcoal',
      },
    ],
  },

  experience: {
    heading: 'Work Experience',
    totalDuration: '9 Months',
    totalDurationLabel: 'Total Experience',
    items: [
      {
        id: 'growthskill',
        number: '01',
        role: 'Head of Product Management',
        organization: 'GrowthSkill',
        period: 'Sep - Dec 2026',
        program: 'Bootcamp Product Development',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          'Develop bootcamps that match the needs of each target segment.',
        whatIDid:
          'Led 6 staff and 1 vice; defined target segments and learning outcomes before curriculum design; ran observations and surveyed 20-30 respondents with the team; worked with mentors and the curriculum team.',
        outcome: '3 bootcamp products.',
        gallery: growthSkillGallery,
        details: growthSkillDetails,
        accent: 'amber',
      },
      {
        id: 'pusat-karir',
        number: '02',
        role: 'Head of Project Management',
        organization: 'Pusat Karir UIN Jakarta',
        period: 'Dec 2025 - Jun 2026',
        program: 'Career Center Programs',
        problemOrGoalLabel: 'Problem',
        problemOrGoal: 'Events were attended mostly by the interns themselves.',
        whatIDid:
          'Redefined each program around a clear target audience and segment; led a cross-functional team of 47 staff.',
        outcome: '60% higher participation than the previous season.',
        gallery: pusatKarirGallery,
        details: pusatKarirDetails,
        accent: 'cobalt',
      },
    ],
  },

  organization: {
    heading: 'Organization',
    items: [
      {
        id: 'himsi',
        number: '01',
        role: 'Vice Chairman',
        organization: 'Himpunan Mahasiswa Sistem Informasi (HIMSI)',
        shortOrganization: 'HIMSI',
        period: 'May 2026 - Present',
        problemOrGoalLabel: 'Goal',
        problemOrGoal:
          "Turn HIMSI's vision into clear impact delivered by every division.",
        whatIDid:
          "I defined what impact HIMSI's vision should create, translated it into direction for each division, and kept their programs aligned while leading 70 people.",
        outcome: '',
        gallery: himsiGallery,
        details: himsiDetails,
        accent: 'emerald',
      },
    ],
  },

  sidesOfMe: {
    eyebrow: 'Beyond projects and organizations',
    buttonLabel: 'Sides of Me',
    // Add new cards to `items` below; Prev/Next controls appear automatically when items.length > 1.
    items: [
      {
        id: 'guest-speaker-pm-bootcamp',
        title: 'Guest Speaker, Project Management Bootcamp',
        role: 'Speaker',
        description:
          'I shared how a project manager should run a project, from preparation to evaluation, turning project management frameworks into practical knowledge for aspiring professionals.',
        highlightsHeading: 'What I Talked About',
        highlights: [
          'Preparing and planning a project',
          'Executing and coordinating the team',
          'Monitoring progress',
          'Evaluating results',
        ],
        // Supports string paths (e.g. '/photo.jpg') or { src, alt, caption } objects.
        photos: [
          {
            src: '/speaker-1.jpg',
            alt: 'Guest Speaker at Project Management Bootcamp online session with participants',
          },
          {
            src: '/speaker-2.jpg',
            alt: 'Certificate of Appreciation as Speaker at Bootcamp-Int Project Management Edition',
          },
        ],
      },
      {
        id: 'speaker-skill-center-2026',
        title: 'Speaker, Skill Center 2026: Bonding & Public Speaking',
        role: 'Speaker',
        description:
          'I shared practical ways to build bonds and communicate effectively, from starting a conversation to developing a lasting connection.',
        highlightsHeading: 'What I Talked About',
        highlights: [
          'How to build bonding',
          'Communicating effectively',
          'Starting and growing a connection',
        ],
        photos: [
          {
            src: '/skill-center-1.jpg',
            alt: 'Speaker at Skill Center 2026 online session with participants',
          },
          {
            src: '/skill-center-2.jpg',
            alt: 'Certificate of Appreciation as Speaker at Skill Center 2026: Bonding & Public Speaking',
          },
        ],
      },
      {
        id: 'bank-indonesia-scholarship-genbi',
        title: 'Bank Indonesia Scholarship Awardee (GenBI)',
        role: 'Human Resources Division, GenBI',
        description:
          'As a Bank Indonesia scholarship awardee, I am part of GenBI (Generasi Baru Indonesia), the community of awardees. In the Human Resources division, I focus on bringing members closer and strengthening their relationships.',
        highlightsHeading: 'What I Do',
        highlights: [
          'Strengthen relationships among GenBI members',
          'Help build a closer, more connected community',
          'Serve as a frontliner representing Bank Indonesia',
        ],
        photos: [
          {
            src: '/genbi-1.jpg',
            alt: 'GenBI (Generasi Baru Indonesia) members at Pemilu and LPJ GenBI 2026',
          },
          {
            src: '/genbi-2.jpg',
            alt: 'Ihsan Ramadhan in GenBI Bank Indonesia scholarship awardee uniform',
          },
        ],
      },
      {
        id: 'bnsp-certified-public-speaking',
        title: 'BNSP Certified in Public Speaking',
        role: 'Certificate Holder',
        description:
          "I hold a public speaking certification from BNSP (Indonesia's National Professional Certification Agency), supporting my work as a speaker and in leading teams.",
        highlights: [],
        photos: [
          {
            src: '/bnsp-public-speaking.jpg',
            alt: 'BNSP Certificate of Competence in Public Speaking (Skema Okupasi Pembicara Publik) awarded to Ihsan Ramadhan',
            preserveFull: true,
          },
        ],
      },
    ],
  },

  skills: {
    heading: 'Skills',
    groups: [
      {
        id: 'product',
        name: 'Product',
        color: 'amber',
        tags: [
          'User Research (Observation, Surveys)',
          'Audience Segmentation',
          'Requirement Definition',
        ],
      },
      {
        id: 'delivery',
        name: 'Delivery',
        color: 'cobalt',
        tags: [
          'Project Planning',
          'Team Coordination',
          'Time Management',
          'Stakeholder Management',
        ],
      },
      {
        id: 'leadership',
        name: 'Leadership',
        color: 'emerald',
        tags: ['Leadership', 'Decision Making', 'Problem Solving'],
      },
    ],
  },

  education: {
    heading: 'Education',
    items: [
      {
        id: 'uin-jakarta',
        degree: 'Bachelor of Information Systems',
        institution: 'UIN Syarif Hidayatullah Jakarta',
        period: 'Aug 2024 - Jul 2028 (expected)',
        gpa: 'GPA 3.54/4.00',
      },
    ],
  },

  certificates: {
    heading: 'Hall of Certificates',
    subtitle: 'Certifications, achievements, and recognitions.',
    emptyPlaceholder: 'Certificate coming soon',
    categories: [
      'Certification',
      'Speaker',
      'Committee & Organization',
      'Others',
    ],
    // Store images in `public/certificates/` and add one entry below to publish a new certificate.
    items: [
      {
        id: 'bnsp-public-speaking',
        title: 'Certificate of Competence in Public Speaking',
        issuer: 'BNSP (Indonesian Professional Certification Authority)',
        year: '2026',
        category: 'Certification',
        image: '/certificates/bnsp-public-speaking.jpg',
      },
      {
        id: 'bootcamp-int-speaker',
        title: 'Speaker, Bootcamp-Int: Project Management Edition',
        issuer: 'Interpelago',
        year: '2026',
        category: 'Speaker',
        image: '/certificates/bootcamp-int-speaker.jpg',
      },
      {
        id: 'skill-center-2026-speaker',
        title: 'Speaker, Skill Center 2026: Bonding & Public Speaking',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2026',
        category: 'Speaker',
        image: '/certificates/skill-center-2026-speaker.jpg',
      },
      {
        id: 'career-compass-expo-2026',
        title: 'Core Team, Job Fair Career Compass Expo',
        issuer: 'Career Development Center UIN Jakarta',
        year: '2026',
        category: 'Committee & Organization',
        image: '/certificates/career-compass-expo-2026.jpg',
      },
      {
        id: 'himsi-board-2025-2026',
        title: 'Management Board Appreciation',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2025/2026',
        category: 'Committee & Organization',
        image: '/certificates/himsi-board-2025-2026.jpg',
      },
      {
        id: 'training-camp-2025',
        title: 'Chief Executive, Training Camp 2025',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2025',
        category: 'Committee & Organization',
        image: '/certificates/training-camp-2025.jpg',
      },
      {
        id: 'pbak-information-system-2025',
        title: 'Head of Public Relations, PBAK Information System 2025',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2025',
        category: 'Committee & Organization',
        image: '/certificates/pbak-information-system-2025.jpg',
      },
      {
        id: 'meet-up-16',
        title: 'Head of Public Relations, MEET UP 16.0',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '',
        category: 'Committee & Organization',
        image: '/certificates/meet-up-16.jpg',
      },
      {
        id: 'hec-public-relations-en',
        title: 'Head of Division Public Relations, HIMSI E-Sport Competition',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '',
        category: 'Committee & Organization',
        image: '/certificates/hec-public-relations-en.jpg',
      },
      {
        id: 'hec-public-relations-id',
        title: 'Head of Public Relations, HIMSI E-Sport Competition',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '',
        category: 'Committee & Organization',
        image: '/certificates/hec-public-relations-id.jpg',
      },
      {
        id: 'milad-himsi-2025',
        title: 'Event Division Staff, Milad HIMSI 2025',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2025',
        category: 'Committee & Organization',
        image: '/certificates/milad-himsi-2025.jpg',
      },
      {
        id: 'omos-2-volunteer-2025',
        title: 'Volunteer, OMOS 2 (One Mission, One Shodaqoh)',
        issuer: 'HIMSI UIN Syarif Hidayatullah Jakarta',
        year: '2025',
        category: 'Others',
        image: '/certificates/omos-2-volunteer-2025.jpg',
      },
    ],
  },

  contact: {
    heading: 'Contact',
    email: 'ihsnrmdhan@gmail.com',
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ihsan-ramadhan-985a70322/',
    },
  },
}
