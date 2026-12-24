export interface ProfileConfig {
  name: string;
  roleLine: string;
  college: string;
  location: string;
  playerClass: string;
  rank: string;
  guild: string;
  specialization: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  otherSocialUrl: string;
  otherSocialLabel: string;
}

export interface AffinityTrait {
  id: string;
  label: string;
  descriptor: string;
  visualFill: number; // purely visual proportion — NOT a numeric score
}

export type SkillCategory =
  | 'PROGRAMMING'
  | 'ARTIFICIAL INTELLIGENCE'
  | 'DEVELOPMENT'
  | 'TOOLS'
  | 'SOFT SKILLS';

export interface SkillNode {
  id: string;
  category: SkillCategory;
  name: string;
  state: 'core' | 'placeholder';
  tier: 1 | 2 | 3;
  description: string;
}

export interface QuestProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  achievement: string;
  status: string;
  summary: string;
  missionDetails: string[];
  imageUrl: string;
  imageAlt: string;
  techStack: string[];
  techPlaceholderNote: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface AchievementEntry {
  id: string;
  rankLabel: string;
  title: string;
  context: string;
  description: string;
  stageTag: string;
  accent: 'cobalt' | 'violet' | 'silver';
}

export interface JourneyStage {
  id: string;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  highlight?: string;
}

// Local user-provided reference artwork assets
export const REFERENCE_ASSETS = {
  introEyeVoid: '/assets/aistudio/874c6cc004e6ffb7b8bd9d4761388208_442a882c.jpg',
  heroPortrait: '/assets/aistudio/8a8776f2542f3635ea883f4d08815ae1_8756760c.jpg',
  statusSilhouette: '/assets/aistudio/download_31f1f118.png',
  purplePoster: '/assets/aistudio/videoframe_6606_2e120aae.png',
  mangaCollage: '/assets/aistudio/download__1__6a592fca.png',
} as const;

export const GENERATED_ASSETS = {
  questProofboard: '/src/assets/images/quest_proofboard_1798102881221.jpg',
  questHackap: '/src/assets/images/quest_hackap_1798102882716.jpg',
  statusCrest: '/src/assets/images/status_monarch_crest_1798102881756.jpg',
  guildHall: '/src/assets/images/guild_headquarters_1798102882305.jpg',
} as const;

export const DEFAULT_PROFILE: ProfileConfig = {
  name: 'MOHAMMAD UMEZ',
  roleLine: 'Computer Science & Engineering (Artificial Intelligence)',
  college: "Vignan's Institute of Information Technology",
  location: 'Visakhapatnam',
  playerClass: 'AI ENGINEERING STUDENT',
  rank: 'DEVELOPMENT IN PROGRESS',
  guild: 'INDEPENDENT THINKER',
  specialization: 'TECHNOLOGY & INNOVATION',
  email: 'mohammadumez4@gmail.com',
  linkedinUrl:
    'https://www.linkedin.com/in/mohammad-umez-971aa7443?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  githubUrl: 'https://github.com/umezmd',
  otherSocialUrl: '',
  otherSocialLabel: 'Portfolio / X',
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Mohammad Umez, a Computer Science and Engineering (Artificial Intelligence) student at Vignan's Institute of Information Technology, Visakhapatnam, driven by curiosity, creativity, and a passion for technology and entrepreneurship.",
  "I enjoy exploring ideas, understanding how systems work beneath the surface, and transforming creative concepts into practical solutions that address real-world challenges.",
  "Beyond the classroom, hackathons and innovation-driven collaborations have sharpened how I think under pressure — turning early ideas into working prototypes alongside dedicated teammates.",
];

export const INTERESTS_LIST: string[] = [
  'Artificial Intelligence',
  'Software Development',
  'Emerging Technologies',
  'Product Development',
  'Entrepreneurship',
  'Innovative Problem Solving',
];

export const VISION_TEXT =
  'To become an entrepreneur, build innovative technology-driven products, and create businesses that solve meaningful real-world problems.';

export const PHILOSOPHY_QUOTE =
  "I don't just want to understand technology. I want to use it to create things that make a difference.";

export const AFFINITY_TRAITS: AffinityTrait[] = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    descriptor: 'Drawn to how emerging technologies work and where new ideas lead.',
    visualFill: 92,
  },
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    descriptor: 'Tested in high-pressure 24-hour hackathon environments.',
    visualFill: 88,
  },
  {
    id: 'creativity',
    label: 'Creativity',
    descriptor: 'Turning raw concepts into practical, product-oriented solutions.',
    visualFill: 85,
  },
  {
    id: 'technical-learning',
    label: 'Technical Learning',
    descriptor: 'Actively expanding foundations across AI and software development.',
    visualFill: 82,
  },
  {
    id: 'leadership',
    label: 'Leadership',
    descriptor: 'Growing communication, team alignment, and entrepreneurial ownership.',
    visualFill: 80,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'PROGRAMMING',
  'ARTIFICIAL INTELLIGENCE',
  'DEVELOPMENT',
  'TOOLS',
  'SOFT SKILLS',
];

export const DEFAULT_SKILLS: SkillNode[] = [
  {
    id: 'prog-1',
    category: 'PROGRAMMING',
    name: '[Add Primary Language]',
    state: 'placeholder',
    tier: 1,
    description:
      'Editable slot — click this node to add your primary programming language locally.',
  },
  {
    id: 'prog-2',
    category: 'PROGRAMMING',
    name: '[Add Secondary Language]',
    state: 'placeholder',
    tier: 2,
    description: 'Editable slot — add another language you build with regularly.',
  },
  {
    id: 'prog-3',
    category: 'PROGRAMMING',
    name: '[Add Core CS Focus]',
    state: 'placeholder',
    tier: 3,
    description:
      'Editable slot — specify data structures, algorithms, or systems topics you are actively mastering.',
  },
  {
    id: 'ai-1',
    category: 'ARTIFICIAL INTELLIGENCE',
    name: 'Artificial Intelligence',
    state: 'core',
    tier: 1,
    description:
      'Primary academic specialization in CSE (Artificial Intelligence) — exploring intelligent systems and practical applications.',
  },
  {
    id: 'ai-2',
    category: 'ARTIFICIAL INTELLIGENCE',
    name: 'Emerging Technologies',
    state: 'core',
    tier: 2,
    description:
      'Continuously tracking new shifts in AI tooling, automation, and product possibilities.',
  },
  {
    id: 'ai-3',
    category: 'ARTIFICIAL INTELLIGENCE',
    name: '[Add AI Framework / Stack]',
    state: 'placeholder',
    tier: 3,
    description:
      'Editable slot — add specific ML/AI libraries or model workflows when ready.',
  },
  {
    id: 'dev-1',
    category: 'DEVELOPMENT',
    name: 'Software Development',
    state: 'core',
    tier: 1,
    description:
      'Translating conceptual ideas into functional software solutions through experimentation and real-world builds.',
  },
  {
    id: 'dev-2',
    category: 'DEVELOPMENT',
    name: 'Product Development',
    state: 'core',
    tier: 2,
    description:
      'Thinking beyond code to design products that solve meaningful user problems.',
  },
  {
    id: 'dev-3',
    category: 'DEVELOPMENT',
    name: '[Add Dev Stack / Frameworks]',
    state: 'placeholder',
    tier: 3,
    description:
      'Editable slot — list your preferred frontend, backend, or mobile frameworks here.',
  },
  {
    id: 'tools-1',
    category: 'TOOLS',
    name: '[Add Version Control / IDE]',
    state: 'placeholder',
    tier: 1,
    description: 'Editable slot — add your daily development workflow tools.',
  },
  {
    id: 'tools-2',
    category: 'TOOLS',
    name: '[Add Cloud / Deployment Tool]',
    state: 'placeholder',
    tier: 2,
    description: 'Editable slot — add hosting, container, or database tools you use.',
  },
  {
    id: 'tools-3',
    category: 'TOOLS',
    name: '[Add Design / Prototyping Tool]',
    state: 'placeholder',
    tier: 3,
    description: 'Editable slot — add tools used for wireframing or hackathon pitching.',
  },
  {
    id: 'soft-1',
    category: 'SOFT SKILLS',
    name: 'Innovative Problem Solving',
    state: 'core',
    tier: 1,
    description:
      'Approaching ambiguous challenges methodically — sharpened during a 24-hour hackathon build.',
  },
  {
    id: 'soft-2',
    category: 'SOFT SKILLS',
    name: 'Teamwork & Communication',
    state: 'core',
    tier: 2,
    description:
      'Collaborating across fast-moving teams to ship cohesive prototypes under strict deadlines.',
  },
  {
    id: 'soft-3',
    category: 'SOFT SKILLS',
    name: 'Leadership & Entrepreneurship',
    state: 'core',
    tier: 3,
    description:
      'Actively building an entrepreneurial mindset aimed at creating lasting, high-impact ventures.',
  },
];

export const QUEST_PROJECTS: QuestProject[] = [
  {
    id: 'proofboard',
    code: 'QUEST 01',
    title: 'PROOFBOARD',
    subtitle: 'Document Authenticity & Verification',
    achievement: 'Top 30 — 24-Hour Hackathon',
    status: 'COMPLETED MILESTONE',
    summary:
      'Developed during an intensive 24-hour hackathon, Proofboard focuses on establishing document authenticity and trustworthy verification.',
    missionDetails: [
      'Mission objective: Address document authenticity and verification challenges under a strict 24-hour sprint.',
      'Team execution: Collaborated from initial concept scoping through working prototype presentation.',
      'Outcome: Placed in the Top 30 teams, strengthening rapid problem-solving and teamwork under pressure.',
    ],
    imageUrl: GENERATED_ASSETS.questProofboard,
    imageAlt: 'Crystalline document plates linked by luminous geometric verification grids',
    techStack: [],
    techPlaceholderNote: '[Editable — add verified technology stack]',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'hackap',
    code: 'QUEST 02',
    title: 'HACKAP',
    subtitle: 'Mentorship-Bound Innovation Project',
    achievement: '2nd Place — HackAP',
    status: 'PROGRESSING TO MENTORSHIP',
    summary:
      'Secured 2nd place at HackAP with a technology-driven solution now advancing toward mentorship and further guided development.',
    missionDetails: [
      'Milestone achieved: Earned 2nd Place recognition at HackAP.',
      'Current phase: Progressing into mentorship and deeper technical/product refinement.',
      'Long-term horizon: Exploring potential pathways to evolve the project into a real-world startup.',
    ],
    imageUrl: GENERATED_ASSETS.questHackap,
    imageAlt: 'Obsidian spire rising from a fractured mirror surface toward a rotating dimensional gate',
    techStack: [],
    techPlaceholderNote: '[Editable — add verified technology stack & project title]',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'ach-hackap',
    rankLabel: '2ND PLACE',
    title: 'HackAP',
    context: 'Competitive Innovation Hackathon',
    description:
      'Secured 2nd place, fueling a deeper drive to build technology-driven products. The project is now moving toward mentorship with potential startup opportunities ahead.',
    stageTag: 'CURRENT PEAK',
    accent: 'violet',
  },
  {
    id: 'ach-top30',
    rankLabel: 'TOP 30',
    title: '24-Hour Hackathon',
    context: 'High-Pressure Sprint Execution',
    description:
      'Earned a Top 30 finish in an intense 24-hour hackathon, proving the ability to align with a team, iterate rapidly, and turn ideas into tangible solutions.',
    stageTag: 'PROVING GROUND',
    accent: 'cobalt',
  },
  {
    id: 'ach-proofboard',
    rankLabel: 'PROJECT BUILD',
    title: 'Proofboard',
    context: 'Document Authenticity & Verification',
    description:
      'Built a solution focused on document authenticity and verification — marking a pivotal step from classroom concepts to applied problem solving.',
    stageTag: 'KEY ARTIFACT',
    accent: 'silver',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'stage-1',
    stageNumber: 'STAGE 01',
    title: 'The Beginning',
    subtitle: 'Discovering Technology',
    description:
      'Curiosity sparked an interest in understanding how software and modern technology actually work beneath the surface.',
  },
  {
    id: 'stage-2',
    stageNumber: 'STAGE 02',
    title: 'The Explorer',
    subtitle: 'AI & Software Development',
    description:
      "Pursuing Computer Science & Engineering (Artificial Intelligence) at Vignan's Institute of Information Technology, Visakhapatnam.",
  },
  {
    id: 'stage-3',
    stageNumber: 'STAGE 03',
    title: 'The Builder',
    subtitle: 'Proofboard & Hackathons',
    description:
      'Built Proofboard in a 24-hour hackathon focused on document authenticity and verification, earning a Top 30 finish.',
    highlight: 'Top 30 Finish',
  },
  {
    id: 'stage-4',
    stageNumber: 'STAGE 04',
    title: 'The Competitor',
    subtitle: '2nd Place at HackAP',
    description:
      'Secured 2nd place at HackAP. The project is now progressing toward mentorship with potential startup opportunities.',
    highlight: '2nd Place',
  },
  {
    id: 'stage-5',
    stageNumber: 'STAGE 05',
    title: 'The Next Evolution',
    subtitle: 'Products & Entrepreneurship',
    description:
      'Actively honing technical skills, leadership, and an entrepreneurial mindset to build products that create lasting impact.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;
