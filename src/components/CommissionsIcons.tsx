import {
  Bot,
  BriefcaseBusiness,
  CalendarCheck2,
  Clapperboard,
  Code2,
  Database,
  Film,
  GraduationCap,
  LayoutGrid,
  MapPin,
  ReceiptText,
  Server,
  ShoppingCart,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  siCplusplus,
  siCss,
  siDocker,
  siFirebase,
  siGit,
  siGithub,
  siHostinger,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siVercel,
  siVuedotjs,
} from 'simple-icons';
import type { CommissionServiceId, TechStackCategoryId } from '../data/portfolio';

function SimpleIconSvg({
  path,
  title,
  color,
  size = 18,
  className = '',
}: {
  path: string;
  title: string;
  color: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.26-2.08 3.55-5.15 3.55-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.17 7.17 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function JavaMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.6 15.6s-1.08.63.77.84c2.25.25 3.4.22 5.88-.25 0 0 .65.41 1.56.76-5.55 2.38-12.56-.14-8.21-1.35Z"
        fill="#5382A1"
      />
      <path
        d="M8.92 12.82s-1.22.9.64 1.1c2.42.25 4.33.27 7.64-.36 0 0 .46.46 1.17.71-6.71 1.96-14.18.15-9.45-1.45Z"
        fill="#5382A1"
      />
      <path
        d="M13.38 8.32c1.38 1.59-.36 3.02-.36 3.02s3.51-1.81 1.9-4.08c-1.51-2.12-2.66-3.17 3.6-6.8 0 0-9.84 2.46-5.14 7.86Z"
        fill="#F89820"
      />
      <path
        d="M18.96 18.08s.8.66-.88 1.17c-3.19.97-13.29 1.26-16.1.04-1.01-.44.88-1.05 1.48-1.18.62-.13.97-.11.97-.11-1.12-.79-7.24 1.55-3.11 2.22 11.27 1.83 20.54-.82 17.64-2.14Z"
        fill="#5382A1"
      />
      <path
        d="M10.12 10.02s-5.18 1.23-1.83 1.67c1.41.19 4.22.15 6.84-.07 2.14-.18 4.29-.57 4.29-.57s-.75.32-1.3.7c-5.26 1.38-15.42.74-12.5-.68 2.47-1.19 4.5-1.05 4.5-1.05Z"
        fill="#5382A1"
      />
      <path
        d="M18.02 14.37c5.35-2.78 2.88-5.45 1.15-5.09-.42.09-.61.17-.61.17s.16-.25.46-.36c3.42-1.2 6.06 3.55-1.1 5.44 0 0 .08-.07.1-.16Z"
        fill="#5382A1"
      />
      <path
        d="M14.7 1.25s2.96 2.96-2.81 7.51c-4.62 3.65-1.05 5.73 0 8.11-2.7-2.43-4.68-4.57-3.35-6.56 1.95-2.92 7.36-4.34 6.16-9.06Z"
        fill="#F89820"
      />
      <path
        d="M10.35 22.1c5.13.33 13.02-.18 13.2-2.6 0 0-.36.92-4.24 1.65-4.39.83-9.8.73-13.01.2 0 0 .66.54 4.05.75Z"
        fill="#5382A1"
      />
    </svg>
  );
}

function CSharpMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1.5 21.1 6.75v10.5L12 22.5l-9.1-5.25V6.75L12 1.5Z"
        fill="#68217A"
      />
      <path
        d="M12 1.5 21.1 6.75v10.5L12 22.5V1.5Z"
        fill="#9B4F96"
        opacity="0.35"
      />
      <text
        x="11.8"
        y="15.2"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontWeight="800"
        fontSize="8.8"
        fill="#FFFFFF"
      >
        C#
      </text>
    </svg>
  );
}

function VbNetMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#1E6FD9" />
      <text
        x="12"
        y="15.4"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontWeight="800"
        fontSize="9.8"
        letterSpacing="-0.5"
        fill="#FFFFFF"
      >
        VB
      </text>
    </svg>
  );
}

function CapCutMark({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="tech-logo-mono"
      aria-hidden="true"
    >
      <path
        d="M4.5 7.2 19.5 16.8M4.5 16.8 19.5 7.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M3.5 9.2h2.2M3.5 14.8h2.2M18.3 9.2h2.2M18.3 14.8h2.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="2.2"
        y="4.5"
        width="19.6"
        height="15"
        rx="3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.65"
      />
    </svg>
  );
}

function VsCodeMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M17.3 1.4 8.2 9.7 3.7 6.3 2 7.2v9.6l1.7.9 4.5-3.4 9.1 8.3 4.7-2.2V3.6L17.3 1.4Z"
        fill="#0065A9"
      />
      <path
        d="m17.3 1.4-9.1 8.3 4.3 3.3 9.5-7.2V3.6L17.3 1.4Z"
        fill="#007ACC"
      />
      <path
        d="m2 16.8 1.7.9 8.8-6.7-4.3-3.3L2 16.8Z"
        fill="#007ACC"
      />
      <path
        d="M17.3 1.4v21.2l4.7-2.2V3.6L17.3 1.4Z"
        fill="#1F9CF0"
      />
      <path
        d="M17.3 16.9 8.2 9.7l4.3-3.3 4.8 3.7v6.8Z"
        fill="#007ACC"
        opacity="0.2"
      />
    </svg>
  );
}

function AntigravityMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="agArchGrad" x1="3" y1="20" x2="21" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="32%" stopColor="#4285F4" />
          <stop offset="68%" stopColor="#8AB4F8" />
          <stop offset="100%" stopColor="#EA4335" />
        </linearGradient>
        <linearGradient id="agAccentGrad" x1="5" y1="8" x2="18" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBC05" />
          <stop offset="48%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#34A853" />
        </linearGradient>
      </defs>
      <path
        d="M3.6 19.8c-.9-.4-1.1-1.4-.4-2.6C5.6 13.1 8.4 4.2 12 4.2s6.4 8.9 8.8 13c.7 1.2.5 2.2-.4 2.6-1 .4-2.1-.3-3.3-2.2-1.6-2.5-3.2-4.8-5.1-4.8s-3.5 2.3-5.1 4.8c-1.2 1.9-2.3 2.6-3.3 2.2Z"
        fill="url(#agArchGrad)"
      />
      <path
        d="M12 4.2c1.8 0 3.3 2.3 4.8 5.4-1.4-.9-2.9-1.5-4.8-1.5s-3.4.6-4.8 1.5c1.5-3.1 3-5.4 4.8-5.4Z"
        fill="url(#agAccentGrad)"
        opacity="0.72"
      />
    </svg>
  );
}

export function ServiceIcon({ id }: { id: CommissionServiceId }) {
  switch (id) {
    case 'pos':
      return <ReceiptText size={18} strokeWidth={1.9} />;
    case 'management':
      return <BriefcaseBusiness size={18} strokeWidth={1.9} />;
    case 'ecommerce':
      return <ShoppingCart size={18} strokeWidth={1.9} />;
    case 'booking':
      return <CalendarCheck2 size={18} strokeWidth={1.9} />;
    case 'automation':
      return <Bot size={18} strokeWidth={1.9} />;
    case 'directory':
      return <MapPin size={18} strokeWidth={1.9} />;
    case 'capstone':
      return <GraduationCap size={18} strokeWidth={1.9} />;
    case 'auth':
      return <GoogleMark size={18} />;
    case 'video':
      return <Clapperboard size={18} strokeWidth={1.9} />;
    case 'fullstack':
      return <Code2 size={18} strokeWidth={1.9} />;
  }
}

export function StackCategoryIcon({ id }: { id: TechStackCategoryId }) {
  switch (id) {
    case 'backend':
      return <Server size={14} strokeWidth={2} />;
    case 'frontend':
      return <LayoutGrid size={14} strokeWidth={2} />;
    case 'database':
      return <Database size={14} strokeWidth={2} />;
    case 'tools':
      return <Wrench size={14} strokeWidth={2} />;
  }
}

export function TechLogo({ name }: { name: string }) {
  switch (name) {
    case 'Node.js':
      return <SimpleIconSvg path={siNodedotjs.path} title="Node.js" color="#68C257" />;
    case 'Python (Django)':
      return <SimpleIconSvg path={siPython.path} title="Python" color="#4B9CD3" />;
    case 'PHP (Laravel)':
      return <SimpleIconSvg path={siPhp.path} title="PHP" color="#8993BE" />;
    case 'Java':
      return <JavaMark />;
    case 'C# / C++':
      return (
        <span className="tech-logo-pair" aria-hidden="true">
          <CSharpMark size={16} />
          <SimpleIconSvg path={siCplusplus.path} title="C++" color="#2F80ED" size={16} />
        </span>
      );
    case 'VB.NET':
      return <VbNetMark />;
    case 'React':
      return <SimpleIconSvg path={siReact.path} title="React" color="#61DAFB" />;
    case 'Vue.js':
      return <SimpleIconSvg path={siVuedotjs.path} title="Vue.js" color="#42B883" />;
    case 'HTML5':
      return <SimpleIconSvg path={siHtml5.path} title="HTML5" color="#E34F26" />;
    case 'CSS3':
      return <SimpleIconSvg path={siCss.path} title="CSS3" color="#3B9BFF" />;
    case 'JavaScript':
      return <SimpleIconSvg path={siJavascript.path} title="JavaScript" color="#F7DF1E" />;
    case 'Tailwind CSS':
      return <SimpleIconSvg path={siTailwindcss.path} title="Tailwind CSS" color="#38BDF8" />;
    case 'MySQL':
      return <SimpleIconSvg path={siMysql.path} title="MySQL" color="#38A3D1" />;
    case 'MongoDB':
      return <SimpleIconSvg path={siMongodb.path} title="MongoDB" color="#4FC45B" />;
    case 'PostgreSQL':
      return <SimpleIconSvg path={siPostgresql.path} title="PostgreSQL" color="#5C8DF6" />;
    case 'Firebase':
      return <SimpleIconSvg path={siFirebase.path} title="Firebase" color="#FFB300" />;
    case 'Vercel Hosting':
      return (
        <SimpleIconSvg
          path={siVercel.path}
          title="Vercel"
          color="currentColor"
          size={15}
          className="tech-logo-mono"
        />
      );
    case 'Git / GitHub':
      return (
        <span className="tech-logo-pair" aria-hidden="true">
          <SimpleIconSvg path={siGit.path} title="Git" color="#F05032" size={15} />
          <SimpleIconSvg
            path={siGithub.path}
            title="GitHub"
            color="currentColor"
            size={15}
            className="tech-logo-mono"
          />
        </span>
      );
    case 'VS Code':
      return <VsCodeMark size={17} />;
    case 'Antigravity':
      return <AntigravityMark size={18} />;
    case 'Docker':
      return <SimpleIconSvg path={siDocker.path} title="Docker" color="#2496ED" />;
    case 'Web Automation / APIs':
      return <Workflow size={17} strokeWidth={1.9} className="tech-logo-accent" />;
    case 'CapCut':
      return <CapCutMark size={18} />;
    case 'AI Video Editing':
      return <Film size={17} strokeWidth={1.9} className="tech-logo-violet" />;
    case 'Hostinger':
      return <SimpleIconSvg path={siHostinger.path} title="Hostinger" color="#8C68FF" />;
    default:
      return <Code2 size={17} strokeWidth={1.9} className="tech-logo-accent" />;
  }
}
