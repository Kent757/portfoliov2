export type HeroModeId = 'human' | 'robot' | 'blueprint';

export interface HeroModeMeta {
  id: HeroModeId;
  label: string;
  dot: string;
  caption: string;
  src: string;
  alt: string;
}

export interface ProjectStage {
  id: string;
  src: string;
  alt: string;
  title: string;
  meta: string;
  classes: number;
  sub: string;
  stack: string[];
  liveUrl?: string;
}

export interface EducationEntry {
  period: string;
  institution: string;
  program: string;
  location: string;
  detail: string;
}

export interface AiToolEntry {
  name: string;
  logo: string;
  role: string;
  focus: string;
}

export interface SocialLinkEntry {
  platform: string;
  handle: string;
  url: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export const HERO_MODES: HeroModeMeta[] = [
  {
    id: 'human',
    label: 'Original',
    dot: '#35c9ff',
    caption: 'BSIS Student · Java Developer',
    src: '/assets/portfolio/kent-human.jpg',
    alt: 'Kent John Paroni portrait in formal attire',
  },
  {
    id: 'robot',
    label: 'Robot Mode',
    dot: '#00b8ef',
    caption: 'Systems Builder · AI-Assisted Workflow',
    src: '/assets/portfolio/kent-robot.jpg',
    alt: 'Kent John Paroni portrait in stylized robot mode',
  },
  {
    id: 'blueprint',
    label: 'Cyan Grid',
    dot: '#18d08a',
    caption: 'TESDA NC II · Computer Systems Servicing',
    src: '/assets/portfolio/kent-robot.jpg',
    alt: 'Kent John Paroni portrait in cyan blueprint visualization',
  },
];

export const SHOWCASE_STAGES: ProjectStage[] = [
  {
    id: 'carepoint',
    src: '/assets/portfolio/carepoint-showcase.jpg',
    alt: 'Modern clinic reception desk with cyan-lit queue monitor and tablet kiosk representing CarePoint',
    title: 'CarePoint',
    meta: 'Web App · DSA 2026 · Clinic Management',
    classes: 0,
    sub: 'Real-time clinic appointments, priority queue tracking, and role-based portals for patients, staff, and admins.',
    stack: ['Web App', 'Priority Queue', 'Appointments', 'RBAC', 'DSA 2026'],
    liveUrl: 'https://carepoint-kenjorn-dev.vercel.app',
  },
  {
    id: 'aerox-155',
    src: '/assets/portfolio/aerox-showcase.jpg',
    alt: 'Matte black 155cc sport automatic scooter with cyan rim lighting in a dark basalt studio representing Yamaha Aerox 155',
    title: 'Yamaha Aerox 155',
    meta: '3D Product Page · Interactive Configurator',
    classes: 0,
    sub: 'Sport scooter landing page featuring a 155cc VVA showcase, 5 colorway switches, and interactive configurator.',
    stack: ['3D Landing', 'WebGL', 'Colorway Switcher', 'Configurator'],
    liveUrl: 'https://remix-3d-product-landing-page-template-6786.ai.studio/',
  },
  {
    id: 'material-flask',
    src: '/assets/portfolio/material-flask-showcase.jpg',
    alt: 'Matte olive-sage insulated stainless steel water flask on dark wet basalt overlooking twilight alpine peaks representing Material Flask',
    title: 'Material Flask',
    meta: '3D Product Page · Thermal Slider & Bag',
    classes: 0,
    sub: 'Insulated steel bottle landing page with 3 finishes, pinned 4-angle showcase, cold/hot slider, and order bag.',
    stack: ['3D Landing', 'WebGL', 'ScrollTrigger', 'Comparison Slider'],
    liveUrl: 'https://3d-product-eta.vercel.app',
  },
];

export const SOFTWARE_STACK = [
  'Java',
  'Java Swing',
  'Maven',
  'JDBC',
  'MVC',
  'DAO',
  'MySQL',
  'Git',
  'IntelliJ IDEA',
  'VS Code',
  'Antigravity',
];

export const HARDWARE_STACK = [
  'PC Assembly',
  'OS Installation',
  'LAN Setup',
  'Network Config',
  'Server Setup',
  'Preventive Maintenance',
];

export const EDUCATION_ITEMS: EducationEntry[] = [
  {
    period: '2025–Present',
    institution: 'CARD-MRI Development Institute (CMDI)',
    program: 'Bachelor of Science in Information Systems',
    location: 'Bay, Laguna, Philippines',
    detail: '1st Year · Building practical systems alongside core information systems study.',
  },
  {
    period: '2023–2025',
    institution: 'Crecencia Drucila Lopez Senior High School',
    program: 'TVL–ICT · Computer Systems Servicing',
    location: 'San Pablo City, Laguna, Philippines',
    detail: 'Graduated 2025 · Trained in PC assembly, OS installation, LAN setup, and servers.',
  },
  {
    period: '2025',
    institution: 'TESDA — National Certificate II',
    program: 'Computer Systems Servicing',
    location: 'San Pablo City, Laguna, Philippines',
    detail: 'NC II Certified · PC systems, networks, servers, hardware maintenance, and repair.',
  },
];

export const AI_TOOLS: AiToolEntry[] = [
  {
    name: 'Claude AI',
    logo: '/assets/portfolio/claude-ai.png',
    role: 'Code reasoning, architecture decisions, and clean Java logic.',
    focus: 'Code review · Architecture · Debug',
  },
  {
    name: 'Grok AI',
    logo: '/assets/portfolio/grok-ai.png',
    role: 'Fast conversational answers, brainstorming, and rapid problem solving.',
    focus: 'Quick answers · Brainstorming · Ideas',
  },
  {
    name: 'DeepSeek',
    logo: '/assets/portfolio/deepseek-ai.png',
    role: 'Technical deep-dives, algorithms, internals, and programming patterns.',
    focus: 'Algorithms · Technical deep-dives',
  },
  {
    name: 'Gemini AI',
    logo: '/assets/portfolio/gemini-ai.png',
    role: 'Research, documentation, and alternative technical perspectives.',
    focus: 'Research · Documentation · Design',
  },
  {
    name: 'NotebookLM',
    logo: '/assets/portfolio/notebooklm.png',
    role: 'PDF and source-based study conversations for faster understanding.',
    focus: 'Study · PDF analysis · Research',
  },
  {
    name: 'Gamma AI',
    logo: '/assets/portfolio/gamma-ai.png',
    role: 'Polished presentations and visual documentation for project showcases.',
    focus: 'Presentations · Slides · Design',
  },
];

export interface SocialLinkEntry {
  platform: string;
  handle: string;
  url: string;
}

export type CommissionServiceId =
  | 'pos'
  | 'management'
  | 'ecommerce'
  | 'booking'
  | 'automation'
  | 'directory'
  | 'capstone'
  | 'auth'
  | 'video'
  | 'fullstack';

export type TechStackCategoryId = 'backend' | 'frontend' | 'database' | 'tools';

export interface CommissionService {
  id: CommissionServiceId;
  code: string;
  title: string;
  detail: string;
}

export interface TechStackCategory {
  id: TechStackCategoryId;
  title: string;
  items: string[];
}

export const COMMISSION_SERVICES: CommissionService[] = [
  {
    id: 'pos',
    code: '01',
    title: 'POS & Inventory Systems',
    detail: 'Sales tracking, receipts, stock alerts, and daily reporting.',
  },
  {
    id: 'management',
    code: '02',
    title: 'Management Systems',
    detail: 'Clinic, school, salon, and HR record workflows.',
  },
  {
    id: 'ecommerce',
    code: '03',
    title: 'Online Ordering & E-Commerce',
    detail: 'Product catalogs, carts, delivery flow, and order status.',
  },
  {
    id: 'booking',
    code: '04',
    title: 'Booking & Real-Time Appointments',
    detail: 'Schedules, priority queues, and live slot updates.',
  },
  {
    id: 'automation',
    code: '05',
    title: 'Workflow & AI Automation',
    detail: 'Automated tasks, bots, and smart process pipelines.',
  },
  {
    id: 'directory',
    code: '06',
    title: 'Directory, Tracking & Car Rental',
    detail: 'Listings, availability calendars, and booking logs.',
  },
  {
    id: 'capstone',
    code: '07',
    title: 'Capstone & Academic Projects',
    detail: 'Clean documentation-ready builds tailored to your defense.',
  },
  {
    id: 'auth',
    code: '08',
    title: 'Google Sign-In & Secure Auth',
    detail: 'OAuth integration, protected routes, and role-based access.',
  },
  {
    id: 'video',
    code: '09',
    title: 'Short-Form AI Video Editing',
    detail: 'Motion graphics, cuts, and showcase reels.',
  },
  {
    id: 'fullstack',
    code: '10',
    title: 'Custom Full-Stack Web Apps',
    detail: 'End-to-end systems built around your exact requirements.',
  },
];

export const TECH_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Python (Django)', 'PHP (Laravel)', 'Java', 'C# / C++', 'VB.NET'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React', 'Vue.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'database',
    title: 'Database & Cloud',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools, Automation & Deployment',
    items: [
      'Vercel Hosting',
      'Git / GitHub',
      'VS Code',
      'Antigravity',
      'Docker',
      'Web Automation / APIs',
      'CapCut',
      'AI Video Editing',
      'Hostinger',
    ],
  },
];

export const COMMISSION_PILLARS = [
  'Fast Turnaround',
  'Clean Code',
  'Secure Databases',
  'Affordable Rates',
];

export const SOCIAL_LINKS: SocialLinkEntry[] = [
  {
    platform: 'TikTok',
    handle: '@kenjorn.dev',
    url: 'https://www.tiktok.com/@kenjorn.dev',
  },
  {
    platform: 'Instagram',
    handle: '@kenjorn.tech',
    url: 'https://www.instagram.com/kenjorn.tech',
  },
  {
    platform: 'Facebook',
    handle: 'Kent Paroni',
    url: 'https://www.facebook.com/kent.paroni',
  },
];

export function getTotalJavaClasses(stages: ProjectStage[] = SHOWCASE_STAGES): number {
  return stages.reduce((sum, stage) => sum + stage.classes, 0);
}

export function getJavaSystemCount(stages: ProjectStage[] = SHOWCASE_STAGES): number {
  return stages.filter((stage) => stage.classes > 0).length;
}

export function clampSplitPct(pct: number): number {
  if (!Number.isFinite(pct)) return 50;
  return Math.max(0, Math.min(100, pct));
}

export function getStageIndexFromProgress(
  progress: number,
  totalStages: number = SHOWCASE_STAGES.length
): number {
  if (totalStages <= 1) return 0;
  const maxT = (totalStages - 1) * 1.05 + 0.35;
  const t = Math.max(0, Math.min(1, progress)) * maxT;
  for (let i = totalStages - 1; i >= 1; i--) {
    const threshold = 0.25 + (i - 1) * 1.05 + 0.72;
    if (t >= threshold) return i;
  }
  return 0;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}
