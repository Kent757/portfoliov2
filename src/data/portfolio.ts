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
    id: 'skybank',
    src: '/assets/portfolio/skybank-showcase.jpg',
    alt: 'Dark slate studio workstation showing banking dashboard charts for SkyBank System',
    title: 'SkyBank System',
    meta: '43 Java classes · Admin + Client Dashboard',
    classes: 43,
    sub: 'Banking management desktop app with accounts, loans, transactions, reports, backup and recovery, and notifications.',
    stack: ['Java', 'Swing', 'JDBC', 'MVC', 'DAO'],
  },
  {
    id: 'mindanaolaw',
    src: '/assets/portfolio/mindanaolaw-showcase.jpg',
    alt: 'Architectural desk with brushed steel scales and ultrawide monitor representing MindanaoLaw Firm System',
    title: 'MindanaoLaw Firm System',
    meta: '70 Java classes · OAuth + Gmail API',
    classes: 70,
    sub: 'Law firm management with cases, clients, appointments, documents, invoices, attendance, audit trails, and OAuth2 integration.',
    stack: ['Java', 'Swing', 'OAuth2', 'Gmail API', 'DAO'],
  },
  {
    id: 'bughaw',
    src: '/assets/portfolio/bughaw-showcase.jpg',
    alt: 'Specialty coffee counter with matte black POS kiosk terminal representing Bughaw Coffee Shop',
    title: 'Bughaw Coffee Shop',
    meta: '60 Java classes · Group Capstone',
    classes: 60,
    sub: 'POS and kiosk system with orders, stock, recipes, promos, loyalty, analytics, QR codes, and receipt printing.',
    stack: ['Java', 'Swing', 'POS', 'QR Code', 'Gson'],
  },
  {
    id: 'psytherapy',
    src: '/assets/portfolio/psytherapy-showcase.jpg',
    alt: 'Minimalist clinic desk with analytics monitor at twilight representing PsyTherapy System Management',
    title: 'PsyTherapy System Management',
    meta: '62 Java classes · Clinic Management',
    classes: 62,
    sub: 'Patient records, scheduling, attendance, role-based access, automated backups, and CSV/PDF reports for clinics.',
    stack: ['Java', 'MariaDB', 'DAO', 'RBAC', 'PDF/CSV'],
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

export function clampSplitPct(pct: number): number {
  if (!Number.isFinite(pct)) return 50;
  return Math.max(0, Math.min(100, pct));
}

export function getStageIndexFromProgress(progress: number): number {
  const t = Math.max(0, Math.min(1, progress)) * 3.5;
  if (t >= 3.07) return 3;
  if (t >= 2.02) return 2;
  if (t >= 0.97) return 1;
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
