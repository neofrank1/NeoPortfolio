"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from "react";

const EMAIL = "neofrank.uy@dev.ph";
const GITHUB_URL = "https://github.com/neofrank1";
const LINKEDIN_URL = "https://www.linkedin.com/in/neo-frank-uy/";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

/* Icons taken from the design file. */
function Svg({ className, fill = false, strokeWidth = 2, children }: { className?: string; fill?: boolean; strokeWidth?: number; children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? undefined : "currentColor"}
      strokeWidth={fill ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

type IconProps = { className?: string };
const MoonIcon = ({ className }: IconProps) => (
  <Svg className={className} strokeWidth={1.8}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></Svg>
);
const ArrowRightIcon = ({ className }: IconProps) => (
  <Svg className={className} strokeWidth={2.2}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></Svg>
);
const FileIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></Svg>
);
const GithubIcon = ({ className }: IconProps) => (
  <Svg className={className} fill>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </Svg>
);
const LinkedinIcon = ({ className }: IconProps) => (
  <Svg className={className} fill>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </Svg>
);
const MailIcon = ({ className }: IconProps) => (
  <Svg className={className}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></Svg>
);
const CopyIcon = ({ className }: IconProps) => (
  <Svg className={className}><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></Svg>
);
const CodeIcon = ({ className }: IconProps) => (
  <Svg className={className}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></Svg>
);
const ServerIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" /><rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" />
  </Svg>
);
const DatabaseIcon = ({ className }: IconProps) => (
  <Svg className={className}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></Svg>
);
const WrenchIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></Svg>
);
const SparklesIcon = ({ className }: IconProps) => (
  <Svg className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></Svg>
);
const GradCapIcon = ({ className }: IconProps) => (
  <Svg className={className} strokeWidth={1.8}><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></Svg>
);

type Copy = { honest: string; corp: string };
type Project = {
  key: string;
  title: string;
  roi: string;
  blurb: Copy;
  modalDesc: string;
  highlights: string[];
  tags: string[];
  status: string;
  dot: string;
  mock: "app" | "movies";
  mockTitle: string;
  mockAction: string;
  demoUrl?: string;
};

const projects: Project[] = [
  {
    key: "inventory",
    title: "Inventory & Sales Management System",
    roi: "ROI: Zero manual spreadsheet formulas broken",
    blurb: {
      honest: "Replacing error-prone spreadsheets before Karen from accounting loses her mind. Tracks stock, POS sales, and automated reports in real time.",
      corp: "An end-to-end operations platform for tracking SKU stock levels, processing sales transactions, and generating automated financial reports.",
    },
    modalDesc:
      "Built to rescue businesses from fragile spreadsheets. Tracks SKUs, supplier restocks, POS sales, and automated profit/loss reports.",
    highlights: [
      "Eliminated manual stock reconciliation errors with transactional MySQL ledger entries",
      "Role-based permissions for cashiers, warehouse staff, and managers",
      "Fast React + TypeScript dashboard backed by clean Laravel REST APIs",
    ],
    tags: ["Laravel", "React", "TypeScript", "MySQL"],
    status: "In active development",
    dot: "bg-emerald-400 animate-pulse",
    mock: "app",
    mockTitle: "Inventory Overview",
    mockAction: "+ New item",
  },
  {
    key: "movieflix",
    title: "Movie Review Platform",
    roi: "ROI: Full auth + relational ratings engine",
    blurb: {
      honest: "Like Rotten Tomatoes, minus the suspiciously high critic scores for terrible sequels. Full user authentication, ratings, likes, and snappy search.",
      corp: "A full-stack content discovery and community review platform featuring authenticated user profiles, weighted ratings, and real-time interactions.",
    },
    modalDesc:
      "A full-stack movie review and rating community where users authenticate, rate films, like reviews, and discover trending titles.",
    highlights: [
      "Type-safe PostgreSQL schema managed via Prisma ORM",
      "Instant optimistic likes and authenticated review moderation",
      "Responsive dark-mode cinema interface built in Next.js & TypeScript",
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    status: "Live platform",
    dot: "bg-emerald-400",
    mock: "movies",
    mockTitle: "MovieFlix",
    mockAction: "Browse titles",
    demoUrl: "https://movie-react-steel-phi.vercel.app",
  },
  {
    key: "scheduling",
    title: "Academic Scheduling System",
    roi: "ROI: Automated room & faculty conflict checks",
    blurb: {
      honest: "Preventing two professors from fighting over Room 304 at 8:00 AM. Automates room allocation, faculty loads, and conflict-free timetables.",
      corp: "An institutional resource scheduling platform designed to coordinate classrooms, faculty assignments, and conflict-free academic time slots.",
    },
    modalDesc:
      "Automates class schedules, room assignments, and faculty timetables so administrators never double-book Room 304 again.",
    highlights: [
      "Real-time conflict detection engine across rooms, instructors, and time blocks",
      "Streamlined semester timetable generation and printable department schedules",
      "Engineered with Laravel, PHP, MySQL, and vanilla JavaScript",
    ],
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    status: "Internal deployment",
    dot: "bg-amber-400",
    mock: "app",
    mockTitle: "Class Scheduling",
    mockAction: "+ New item",
  },
  {
    key: "nativecamp",
    title: "NativeCamp",
    roi: "ROI: High-traffic 24/7 global platform",
    blurb: {
      honest: "Global 24/7 on-demand English learning platform serving thousands of students in Japan and Taiwan without breaking a sweat.",
      corp: "A high-availability global EdTech platform delivering 24/7 on-demand language instruction across international time zones.",
    },
    modalDesc:
      "A global 24/7 on-demand English and language learning platform serving thousands of students across Japan and Taiwan.",
    highlights: [
      "Supports instant on-demand lesson matching across international time zones",
      "Built for high concurrency, reliability, and seamless student-tutor sessions",
      "Global EdTech scale serving active learners 24 hours a day",
    ],
    tags: ["ESL", "Online Learning", "Language Learning"],
    status: "Live global platform",
    dot: "bg-emerald-400",
    mock: "app",
    mockTitle: "Online English Class",
    mockAction: "+ Join lesson",
    demoUrl: "https://nativecamp.net/",
  },
];

const whyMe = [
  {
    tag: "01 // ACCOUNTABILITY",
    tagClass: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
    emoji: "🐳",
    title: "Zero “It Works on My Machine” Excuses",
    blurb: {
      honest: "I containerize with Docker, test edge cases before demo day, and ship production-ready builds—not broken localhost screenshots.",
      corp: "Standardized Docker environments, automated testing workflows, and rigorous staging verification ensure predictable production deployments.",
    },
  },
  {
    tag: "02 // END_TO_END",
    tagClass: "bg-indigo-500/10 border-indigo-500/25 text-indigo-300",
    emoji: "⚡",
    title: "Full-Stack Means No Finger-Pointing",
    blurb: {
      honest: "When a button breaks, the frontend dev can’t blame the backend dev—because they’re both me. One person owns your database, API, and UI.",
      corp: "Unified ownership across database schema design, RESTful APIs, and responsive React/Next.js interfaces eliminates cross-team bottlenecks.",
    },
  },
  {
    tag: "03 // TRANSLATOR",
    tagClass: "bg-amber-500/10 border-amber-500/25 text-amber-300",
    emoji: "🗣️",
    title: "Speaks Both “Business” and “Binary”",
    blurb: {
      honest: "I won’t bury you in jargon about polymorphic database indexes unless you ask. You get plain-English updates, clear timelines, and real ROI.",
      corp: "Clear stakeholder communication translating technical trade-offs into business impact, milestone transparency, and predictable delivery.",
    },
  },
];

const stacks = [
  { icon: CodeIcon, name: "Frontend", tags: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HeroUI"] },
  { icon: ServerIcon, name: "Backend", tags: ["PHP", "Laravel", "Node.js", "REST APIs"] },
  { icon: DatabaseIcon, name: "Database", tags: ["PostgreSQL", "MySQL", "Prisma", "SQL"] },
  { icon: WrenchIcon, name: "Tools", tags: ["Git", "GitHub", "Docker", "Linux", "Vite"] },
  { icon: SparklesIcon, name: "AI Force Multipliers", tags: ["Claude", "Codex", "ChatGPT", "Gemini", "Prompt Engineering"] },
];

const fieldNotes: Record<string, string> = {
  React: "React: Knows why useEffect ran twice in StrictMode and how to prevent it.",
  "Next.js": "Next.js: App Router, SSR, and making Lighthouse scores turn green.",
  TypeScript: "TypeScript: Refuses to use ': any' unless it's 3:59 PM on a Friday.",
  JavaScript: "JavaScript: Understands 'this', closures, and why [] == ![] is true.",
  "Tailwind CSS": "Tailwind CSS: Can center a div in 4 seconds flat without leaving HTML.",
  HeroUI: "HeroUI: Accessible, sleek component primitives shipped fast.",
  PHP: "PHP: Battle-tested across legacy CakePHP/CodeIgniter & modern PHP 8+.",
  Laravel: "Laravel: Eloquent queues, auth, and turning MVPs into products in days.",
  "Node.js": "Node.js: Non-blocking APIs, webhooks, and background workers.",
  "REST APIs": "REST APIs: Clean status codes (never returning 200 OK with an error body).",
  PostgreSQL: "PostgreSQL: Strict constraints, JSONB magic, and rock-solid relational integrity.",
  MySQL: "MySQL: Hunting down N+1 queries and indexing slow production tables.",
  Prisma: "Prisma: End-to-end type-safe migrations without raw SQL typos.",
  SQL: "SQL: Always writes the WHERE clause BEFORE running DELETE or UPDATE.",
  Git: "Git: Knows how to exit Vim AND safely undo a teammate’s force-push.",
  GitHub: "GitHub: Clean PRs, CI/CD actions, and descriptive commit messages.",
  Docker: "Docker: Reproducible containers so dev, staging, and prod actually match.",
  Linux: "Linux: Comfortable in SSH terminals, cron jobs, and Nginx configs.",
  Vite: "Vite: Instant HMR so I never lose my train of thought waiting for builds.",
  Claude: "Claude: Pair-programming partner for architecture reviews & refactoring.",
  Codex: "Codex: Accelerating boilerplate, test generation, and edge-case audits.",
  ChatGPT: "ChatGPT: Rapid rubber-duck debugging at 11:00 PM.",
  Gemini: "Gemini: Multimodal prototyping, UI polish, and deep technical synthesis.",
  "Prompt Engineering": "Prompt Engineering: Turning AI into a reliable junior dev I strictly code-review.",
};

/* Glyph shown inside each tech pill (as in the design file). */
const pillGlyphs: Record<string, { g: string; c: string }> = {
  React: { g: "⚛", c: "text-sky-400" },
  "Next.js": { g: "N", c: "text-white font-bold" },
  TypeScript: { g: "TS", c: "text-blue-400 font-bold" },
  JavaScript: { g: "JS", c: "text-amber-300 font-bold" },
  "Tailwind CSS": { g: "≈", c: "text-cyan-400" },
  HeroUI: { g: "◈", c: "text-zinc-200" },
  PHP: { g: "php", c: "text-indigo-300" },
  Laravel: { g: "❖", c: "text-rose-400" },
  "Node.js": { g: "⬡", c: "text-emerald-400" },
  "REST APIs": { g: "</>", c: "text-zinc-400" },
  PostgreSQL: { g: "🐘", c: "text-sky-300" },
  MySQL: { g: "🐬", c: "text-amber-400" },
  Prisma: { g: "△", c: "text-teal-300" },
  SQL: { g: "</>", c: "text-zinc-400" },
  Git: { g: "⎇", c: "text-orange-400" },
  GitHub: { g: "●", c: "text-zinc-200" },
  Docker: { g: "🐳", c: "text-sky-400" },
  Linux: { g: "🐧", c: "text-amber-300" },
  Vite: { g: "⚡", c: "text-purple-400" },
  Claude: { g: "✺", c: "text-amber-400" },
  Codex: { g: "</>", c: "text-zinc-400" },
  ChatGPT: { g: "</>", c: "text-emerald-400" },
  Gemini: { g: "✦", c: "text-indigo-400" },
  "Prompt Engineering": { g: "</>", c: "text-zinc-400" },
};

const experience = [
  {
    period: "Oct 2023 – Present",
    badge: "Full-time",
    title: "Web Developer",
    org: "Forty Degrees Celsius Inc. · Cebu City",
    current: true,
    text: {
      honest:
        "Develop and maintain production web apps using CakePHP 2, PHP, JavaScript, and jQuery. Slayed 100+ technical tickets across bug fixes, new features, and performance tuning—including optimizing slow database queries that used to make users contemplate life.",
      corp: "Develop and maintain web applications with CakePHP 2, PHP, JavaScript, and jQuery. Resolved 100+ technical tickets across bug fixes, feature work, and performance improvements. Collaborate with senior developers and architects on code refactoring and database query optimization.",
    },
  },
  {
    period: "Feb 2023 – Sep 2023",
    badge: "Internship",
    title: "Web Developer Intern",
    org: "SugboDoc Technologies Inc. · Cebu City",
    current: false,
    text: {
      honest:
        "Built and maintained company web systems using CodeIgniter 3 and Bootstrap 4 without accidentally dropping the production database. Organized complex medical coding datasets across SNOMED, FHIR, ICD-9, and ICD-10 standards.",
      corp: "Developed and maintained company web systems using CodeIgniter 3 and Bootstrap 4. Supported team operations and organized medical coding data across SNOMED, FHIR, ICD-9, and ICD-10 standards.",
    },
  },
];

const scopeTypes = [
  { type: "SaaS / Web Application", title: "Full-Stack Web App / SaaS", sub: "Auth, DB, APIs & sleek UI", cups: 18, weeks: "3–6 weeks" },
  { type: "Internal Dashboard / Operations Tool", title: "Business Dashboard / ERP", sub: "Kill spreadsheets forever", cups: 12, weeks: "2–4 weeks" },
  { type: "High-Converting Landing Page / MVP", title: "Rapid MVP / Launch Site", sub: "Validate fast, look premium", cups: 6, weeks: "1–2 weeks" },
  { type: "Legacy Rescue & Performance Fix", title: "Legacy Code Rescue", sub: "Fix slow queries & spaghetti", cups: 15, weeks: "1–3 weeks" },
];

const urgencies = [
  { urgency: "Chill & Steady", title: "Normal", sub: "Healthy pace", mult: 1, quip: "Plenty of time for unit tests and peaceful sleep.", hot: false },
  { urgency: "Fast-Track Sprint", title: "ASAP", sub: "2x focus sprint", mult: 1.5, quip: "Engaging lo-fi beats & double espresso mode.", hot: false },
  { urgency: "Yesterday (Emergency)", title: "Yesterday", sub: "Investor demo soon", mult: 2.4, quip: "Warning: Requires emergency iced Americanos & immediate kickoff.", hot: true },
];

const navItems = [
  { id: "home", label: "home", short: "home" },
  { id: "why_me", label: "why_hire_me", short: "why_me" },
  { id: "projects", label: "projects", short: "projects" },
  { id: "tech_stack", label: "tech_stack", short: "stack" },
  { id: "experience", label: "experience", short: "experience" },
  { id: "estimator", label: "estimator", short: "estimator" },
];

const PROFILE_SNIPPET = `const developer = {
  name: "Neo Frank D. Uy",
  location: "Cebu City, PH",
  stack: ["Laravel", "React", "Next.js", "TS"],
  caffeineDependency: "Critical",
  cssCenteringSuccessRate: "99.4%",
  tabsOpen: 147,
  openToWork: true,
  availableForFreelance: "Yesterday",
};`;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function spotlight(e: ReactMouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}

function spawnConfetti() {
  const colors = ["#34d399", "#818cf8", "#fbbf24", "#38bdf8"];
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${15 + Math.random() * 25}vh`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 180}px`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1450);
  }
}

function openMail(subject: string, body: string) {
  const a = document.createElement("a");
  a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function AppMock({ title, action }: { title: string; action: string }) {
  const rows = ["bg-slate-200", "bg-slate-200/80", "bg-slate-200/80", "bg-slate-200/60"];
  return (
    <div className="mockup-frame rounded-lg bg-[#e8eef7] text-slate-800 p-2.5 flex gap-2.5 h-44 shadow-inner" aria-hidden="true">
      <div className="w-7 rounded-md bg-[#111522] p-1.5 flex flex-col gap-1.5">
        <div className="h-1.5 w-full rounded-full bg-slate-600" />
        <div className="h-1.5 w-3/4 rounded-full bg-slate-700 mt-1" />
        <div className="h-1.5 w-full rounded-full bg-slate-700" />
        <div className="h-1.5 w-4/5 rounded-full bg-slate-700" />
        <div className="h-1.5 w-full rounded-full bg-slate-700" />
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold text-slate-700 tracking-tight">{title}</span>
          <span className="px-2 py-0.5 rounded bg-blue-500 text-white text-[7px] font-semibold shadow-sm">{action}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-7 rounded bg-white border border-slate-200/80" />
          ))}
        </div>
        <div className="flex-1 rounded bg-white border border-slate-200/80 p-2 flex flex-col justify-between">
          {rows.map((tone, i) => (
            <div key={i} className="grid grid-cols-2 gap-2">
              <div className={`h-1.5 rounded ${tone}`} />
              <div className={`h-1.5 rounded ${tone}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MovieMock({ title, action }: { title: string; action: string }) {
  const posters = [
    "from-rose-500/80 via-red-900/70 to-zinc-900",
    "from-amber-500/80 via-orange-800/70 to-zinc-900",
    "from-stone-400/60 via-red-950/80 to-zinc-900",
    "from-teal-400/70 via-cyan-900/70 to-zinc-900",
    "from-amber-300/80 via-amber-800/70 to-zinc-900",
  ];
  return (
    <div className="mockup-frame rounded-lg bg-gradient-to-b from-[#0b0e17] to-[#121622] p-3 flex flex-col justify-between h-44 border border-white/[0.05]" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="text-[8px] font-bold tracking-wide text-white">{title}</span>
        <span className="px-2 py-0.5 rounded bg-red-600/90 text-white text-[7px] font-semibold">{action}</span>
      </div>
      <div className="grid grid-cols-5 gap-2 my-auto pt-2">
        {posters.map((tone) => (
          <div key={tone} className={`h-24 rounded-md bg-gradient-to-br ${tone} border border-white/15 shadow-md`} />
        ))}
      </div>
    </div>
  );
}

function Modal({
  open,
  onClose,
  label,
  widthClass,
  overlayClass = "bg-black/75",
  scroll = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  widthClass: string;
  overlayClass?: string;
  scroll?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      aria-hidden={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-0 z-50 flex justify-center p-4 ${scroll ? "items-start overflow-y-auto" : "items-center"} ${overlayClass} backdrop-blur-sm transition-[opacity,visibility] duration-200 ${
        open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div className={`w-full ${widthClass} transition-transform duration-200 ${open ? "scale-100" : "scale-95"} ${scroll ? "my-8" : ""}`}>
        {children}
      </div>
    </div>
  );
}

function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-8 h-8 rounded-lg border border-white/10 hover:bg-white/[0.06] flex items-center justify-center text-zinc-400 hover:text-white transition"
    >
      <span aria-hidden="true">✕</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const ideRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineBarRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [midnight, setMidnight] = useState(false);
  const [honest, setHonest] = useState(true);
  const [fading, setFading] = useState(false);
  const [active, setActive] = useState("home");
  const [indicator, setIndicator] = useState({ left: 0, width: 28 });
  const [heroIn, setHeroIn] = useState(false);
  const [lines, setLines] = useState(0);
  const [copyLabel, setCopyLabel] = useState("copy");
  const [toast, setToast] = useState({ message: "", show: false });
  const [terminal, setTerminal] = useState({ open: false, step: 0 });
  const [skillNote, setSkillNote] = useState("Select a skill pill to inspect proficiency & jokes.");
  const [scopeIdx, setScopeIdx] = useState(0);
  const [urgencyIdx, setUrgencyIdx] = useState(0);
  const [modalKey, setModalKey] = useState(projects[0].key);
  const [projectOpen, setProjectOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [brief, setBrief] = useState("");

  const t = (c: Copy) => (honest ? c.honest : c.corp);
  const swapClass = `copy-swap ${fading ? "opacity-[0.35]" : "opacity-100"}`;

  const showToast = useCallback((message: string) => {
    setToast({ message, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((s) => ({ ...s, show: false })), 2800);
  }, []);

  const copyText = useCallback(
    async (text: string, success: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(success);
      } catch {
        showToast("Unable to copy");
      }
    },
    [showToast],
  );

  /* Hero entrance + code lines */
  useEffect(() => {
    const list = timers.current;
    list.push(setTimeout(() => setHeroIn(true), 40));
    for (let i = 0; i < 10; i += 1) {
      list.push(setTimeout(() => setLines((n) => Math.max(n, i + 1)), 220 + i * 80));
    }
    return () => list.forEach(clearTimeout);
  }, []);

  /* Scroll reveal */
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll<HTMLElement>(".reveal-up");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Scroll spy + timeline progress */
  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 180;
      let current = "home";
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && pos >= el.getBoundingClientRect().top + window.scrollY) current = id;
      }
      setActive(current);
      const box = timelineRef.current;
      const bar = timelineBarRef.current;
      if (box && bar) {
        const rect = box.getBoundingClientRect();
        const progress = Math.min(Math.max((window.innerHeight * 0.72 - rect.top) / rect.height, 0), 1);
        bar.style.height = `${Math.round(progress * 100)}%`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Sliding nav underline */
  useEffect(() => {
    const place = () => {
      const el = navRefs.current[active];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  /* Midnight tint */
  useEffect(() => {
    document.documentElement.classList.toggle("midnight-theme", midnight);
    return () => document.documentElement.classList.remove("midnight-theme");
  }, [midnight]);

  /* Modals */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProjectOpen(false);
        setContactOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = projectOpen || contactOpen || resumeOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [projectOpen, contactOpen, resumeOpen]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const toggleTone = () => {
    const next = !honest;
    setFading(true);
    setTimeout(() => {
      setHonest(next);
      setFading(false);
    }, 120);
    showToast(next ? "Honest Developer Mode: Caffeine & truth unlocked" : "Corporate Mode: Buzzwords & synergy engaged");
  };

  const toggleTheme = () => {
    const next = !midnight;
    setMidnight(next);
    showToast(next ? "Theme: Midnight IDE Tint" : "Theme: Deep Obsidian");
  };

  const onIdeMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    spotlight(e);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-2px)`;
  };

  const onIdeLeave = () => {
    if (ideRef.current) ideRef.current.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  const copyProfile = () => {
    copyText(PROFILE_SNIPPET, "Copied profile.ts to clipboard");
    setCopyLabel("copied!");
    setTimeout(() => setCopyLabel("copy"), 1800);
  };

  const runHireScript = () => {
    setTerminal({ open: true, step: 0 });
    [1, 2, 3].forEach((n) => {
      timers.current.push(
        setTimeout(() => {
          setTerminal({ open: true, step: n });
          if (n === 3) {
            spawnConfetti();
            showToast("Diagnostic passed! Ready to ship your project.");
          }
        }, n * 320),
      );
    });
  };

  const openProject = (key: string) => {
    setModalKey(key);
    setProjectOpen(true);
  };

  const onCardKey = (e: ReactKeyboardEvent<HTMLElement>, key: string) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openProject(key);
    }
  };

  const scope = scopeTypes[scopeIdx];
  const urgency = urgencies[urgencyIdx];
  const cups = Math.round(scope.cups * urgency.mult);

  const openContact = (prefill: boolean) => {
    if (prefill) {
      setBrief(`Hi Neo! I'd love to discuss a "${scope.type}" project (Timeline preference: ${urgency.urgency}, ~${scope.weeks}). Let's chat!`);
    }
    setContactOpen(true);
  };

  const submitContact = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    openMail(`Project brief from ${name}`, `${brief}\n\n— ${name} (${from})`);
    setContactOpen(false);
    form.reset();
    setBrief("");
    spawnConfetti();
    showToast("Brief ready! Your email app should open to send it.");
  };

  const modalProject = projects.find((p) => p.key === modalKey) ?? projects[0];
  const stagger = (ms: number) => ({ transitionDelay: `${ms}ms` });
  const reveal = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

  const pillBase =
    "group inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/[0.08] bg-[var(--bg-card)] hover:border-emerald-400/40 hover:bg-emerald-500/[0.05] text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-all duration-200";
  const primaryBtn =
    "group inline-flex items-center justify-center gap-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-mono text-xs sm:text-[13px] font-semibold shadow-lg shadow-emerald-500/15 hover:shadow-emerald-400/30 transition-all duration-300 active:scale-95";
  const eyebrow = "font-mono text-[11px] tracking-wider uppercase text-emerald-400 mb-2";
  const choice = (selected: boolean) =>
    `text-left rounded-xl border transition-all ${
      selected ? "border-emerald-400/50 bg-emerald-500/10 text-white" : "border-white/10 bg-[#0d1017] text-zinc-300 hover:border-white/25"
    }`;

  const codeLines: ReactNode[] = [
    <><span className="text-purple-400">const</span> <span className="text-emerald-400">developer</span> <span className="text-zinc-400">=</span> <span className="text-zinc-300">{"{"}</span></>,
    <><span className="text-zinc-300">name:</span> <span className="text-amber-300">&quot;Neo Frank D. Uy&quot;</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">location:</span> <span className="text-amber-300">&quot;Cebu City, PH&quot;</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">stack:</span> <span className="text-zinc-400">[</span><span className="text-amber-300">&quot;Laravel&quot;</span><span className="text-zinc-400">,</span> <span className="text-amber-300">&quot;React&quot;</span><span className="text-zinc-400">,</span> <span className="text-amber-300">&quot;Next.js&quot;</span><span className="text-zinc-400">,</span> <span className="text-amber-300">&quot;TS&quot;</span><span className="text-zinc-400">],</span></>,
    <><span className="text-zinc-300">caffeineDependency:</span> <span className="text-rose-400">&quot;Critical&quot;</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">cssCenteringSuccessRate:</span> <span className="text-amber-300">&quot;99.4%&quot;</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">tabsOpen:</span> <span className="text-indigo-400">147</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">openToWork:</span> <span className="text-emerald-400">true</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">availableForFreelance:</span> <span className="text-amber-300">&quot;Yesterday&quot;</span><span className="text-zinc-400">,</span></>,
    <><span className="text-zinc-300">{"};"}</span></>,
  ];

  const terminalLines: ReactNode[] = [
    <><span className="text-emerald-400">✔</span> [1/3] Checking Laravel, React, Next.js &amp; SQL readiness... <span className="text-emerald-300">OK</span></>,
    <><span className="text-emerald-400">✔</span> [2/3] Verifying ability to center divs vertically... <span className="text-emerald-300">PASSED</span></>,
    <><span className="text-emerald-400">✔</span> [3/3] Status: <span className="text-amber-300">Available to build your next project!</span></>,
  ];

  return (
    <div ref={rootRef} className="portfolio relative min-h-screen font-mono antialiased selection:bg-emerald-500/25 selection:text-emerald-300">
      <div className="ambient-glow" />
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0" />

      {/* ============ HEADER ============ */}
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[color-mix(in_srgb,var(--bg-primary)_80%,transparent)] backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#home" className="group font-mono text-sm sm:text-[15px] font-semibold tracking-tight flex items-center gap-0.5 shrink-0">
            <span className="text-emerald-400 transition-transform duration-300 group-hover:-translate-x-0.5">~/</span>
            <span className="text-white">neo</span>
            <span className="text-emerald-400">.dev</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center relative gap-6 font-mono text-xs text-zinc-400">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                ref={(el) => {
                  navRefs.current[item.id] = el;
                }}
                className={`py-1.5 transition-colors hover:text-white ${active === item.id ? "text-white" : ""}`}
              >
                {item.label}
              </a>
            ))}
            <span
              id="nav-indicator"
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[1.5px] bg-emerald-400 rounded-full pointer-events-none"
              style={{ width: indicator.width, transform: `translateX(${indicator.left}px)` }}
            />
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTone}
              aria-label="Switch between Honest Developer Mode and Boring Corporate Mode"
              title="Switch between Honest Developer Mode and Boring Corporate Mode"
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[11px] font-mono transition-all active:scale-95 ${
                honest
                  ? "border-emerald-500/35 bg-emerald-500/[0.08] hover:bg-emerald-500/[0.15] text-emerald-300"
                  : "border-indigo-400/35 bg-indigo-500/[0.08] hover:bg-indigo-500/[0.15] text-indigo-300"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${honest ? "bg-emerald-400" : "bg-indigo-400"}`} />
              <span className="hidden sm:inline">{honest ? "mode: honest_dev" : "mode: corporate_safe"}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle terminal atmosphere"
              title="Switch Obsidian / Midnight Terminal Tint"
              className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition-all duration-300 active:scale-90"
            >
              <span className="transition-transform duration-500" style={{ transform: midnight ? "rotate(180deg) scale(1.1)" : "rotate(0deg) scale(1)" }}>
                <MoonIcon className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        <div className="lg:hidden flex items-center justify-center gap-4 py-2 border-t border-white/[0.04] font-mono text-[11px] text-zinc-400 overflow-x-auto px-4">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={`transition-colors hover:text-emerald-400 ${active === item.id ? "text-emerald-400" : ""}`}>
              {item.short}
            </a>
          ))}
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        {/* ============ HERO ============ */}
        <section id="home" className="pt-12 pb-20 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-6" data-hero={heroIn ? "in" : "out"}>
              <div
                className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/[0.07] font-mono text-xs text-emerald-400"
                style={stagger(60)}
              >
                <span className="relative flex h-2 w-2">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className={swapClass}>
                  {t({ honest: "open_to_work = true (and open to coffee bribes)", corp: "status = available_for_consulting_and_engineering" })}
                </span>
              </div>

              <div className="hero-stagger" style={stagger(150)}>
                <h1 className="font-mono text-3xl sm:text-[40px] font-semibold tracking-tight leading-[1.2] text-white">
                  Hi, I’m <span className="hero-name-gradient">Neo Frank D. Uy</span>.
                  <span className={`${swapClass} block text-2xl sm:text-[31px] text-zinc-200 mt-2 font-medium`}>
                    {t({
                      honest: "I turn caffeine and vague client briefs into scalable web apps.",
                      corp: "I architect reliable, scalable full-stack web applications for growing teams.",
                    })}
                  </span>
                </h1>
              </div>

              <div className="hero-stagger font-mono text-sm sm:text-base text-zinc-200 flex items-center gap-2.5" style={stagger(240)}>
                <span className="text-emerald-400 font-semibold">&gt;</span>
                <span>Full-Stack Developer · Cebu City, Philippines</span>
                <span className="cursor-blink text-emerald-400" aria-hidden="true">_</span>
              </div>

              <p className={`${swapClass} hero-stagger font-mono text-[13px] sm:text-sm leading-relaxed text-zinc-400 max-w-xl`} style={stagger(320)}>
                {t({
                  honest:
                    "Specializing in Laravel, React, Next.js, TypeScript, Node.js, PostgreSQL, and MySQL. You bring the napkin sketch and aggressive deadline; I’ll bring clean architecture, zero drama, and code your next developer won’t curse at.",
                  corp: "Specializing in Laravel, React, Next.js, TypeScript, Node.js, PostgreSQL, and MySQL. Focused on delivering maintainable software, resilient APIs, and intuitive user interfaces that drive measurable business value.",
                })}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1" style={stagger(400)}>
                <button type="button" onClick={() => openContact(false)} className={`${primaryBtn} px-5 py-2.5`}>
                  <span>Hire Me Before My Coffee Runs Out</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 bg-[var(--bg-card)] hover:bg-[var(--bg-card-inner)] hover:border-white/25 text-zinc-200 font-mono text-xs sm:text-[13px] font-medium transition-all duration-300 active:scale-95"
                >
                  <span>View Clean Resume (HR Safe)</span>
                  <FileIcon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
              </div>

              <div className="hero-stagger flex flex-wrap items-center gap-2.5 pt-1" style={stagger(480)}>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={pillBase}>
                  <GithubIcon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  <span>github</span>
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={pillBase}>
                  <LinkedinIcon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  <span>linkedin</span>
                </a>
                <button type="button" onClick={() => copyText(EMAIL, `Copied ${EMAIL}`)} className={pillBase}>
                  <MailIcon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  <span>copy_email</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 ide-tilt-wrapper">
              <div ref={ideRef} onMouseMove={onIdeMove} onMouseLeave={onIdeLeave} className="ide-card spotlight-card rounded-xl overflow-hidden shadow-2xl shadow-black/60">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-white/[0.015]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] hover:brightness-125 transition" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] hover:brightness-125 transition" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] hover:brightness-125 transition" />
                    <span className="ml-2 font-mono text-[11px] text-zinc-400">profile.ts</span>
                  </div>
                  <button
                    type="button"
                    onClick={copyProfile}
                    title="Copy profile.ts"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono text-zinc-500 hover:text-emerald-400 hover:bg-white/[0.05] transition-colors"
                  >
                    <CopyIcon className="w-3 h-3" />
                    <span>{copyLabel}</span>
                  </button>
                </div>

                <div className="p-5 font-mono text-[11.5px] sm:text-[12px] leading-[1.8] overflow-x-auto" aria-label="profile.ts source">
                  {codeLines.map((line, i) => (
                    <div key={i} className={`code-line ${i > 0 && i < codeLines.length - 1 ? "pl-4" : ""} ${lines > i ? "revealed" : ""}`}>
                      {line}
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/[0.06] bg-[#0b0d12] px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-400 truncate">
                      <span className="text-emerald-400">$</span> npm run hire-neo
                    </span>
                    <button
                      type="button"
                      onClick={runHireScript}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 font-mono text-[11px] font-medium text-emerald-300 transition-all active:scale-95"
                    >
                      <span>▶ Run</span>
                    </button>
                  </div>
                  <div
                    aria-live="polite"
                    className={`${terminal.open ? "" : "hidden"} mt-2.5 pt-2.5 border-t border-white/[0.05] font-mono text-[11px] leading-relaxed text-zinc-300 space-y-1`}
                  >
                    {terminal.step === 0 ? (
                      <div className="text-zinc-400">Running diagnostics on Neo Frank D. Uy...</div>
                    ) : (
                      terminalLines.slice(0, terminal.step).map((line, i) => <div key={i}>{line}</div>)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHY HIRE ME ============ */}
        <section id="why_me" className="py-12 sm:py-16">
          <div className="reveal-up mb-8">
            <p className={eyebrow}>{"// CLIENT_ROI_GUARANTEE"}</p>
            <h2 className="font-mono text-2xl sm:text-[30px] font-semibold text-white tracking-tight">
              Why clients actually enjoy working with me<span className="cursor-blink text-emerald-400">_</span>
            </h2>
            <p className="font-mono text-xs sm:text-[13px] text-zinc-400 mt-2">
              Besides shipping clean production code on schedule, here is what you avoid by hiring me:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whyMe.map((item, i) => {
              return (
                <div key={item.tag} onMouseMove={spotlight} className="spotlight-card reveal-up rounded-2xl p-6" style={reveal(50 + i * 80)}>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-1 rounded-md border font-mono text-[10px] ${item.tagClass}`}>{item.tag}</span>
                    <span className="text-lg" aria-hidden="true">{item.emoji}</span>
                  </div>
                  <h3 className="font-mono text-base font-semibold text-white mb-2.5">{item.title}</h3>
                  <p className={`${swapClass} font-mono text-xs leading-relaxed text-zinc-400`}>{t(item.blurb)}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" className="py-16 sm:py-24">
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className={eyebrow}>{"// SELECTED_PROJECTS"}</p>
              <h2 className="font-mono text-2xl sm:text-[32px] font-semibold text-white tracking-tight">
                Proof I can actually ship things<span className="cursor-blink text-emerald-400">_</span>
              </h2>
              <p className="font-mono text-xs sm:text-[13px] text-zinc-400 mt-2">
                Real systems solving real operational headaches. Click any card for the full architecture &amp; ROI breakdown.
              </p>
            </div>
            <a
              href="#estimator"
              className="group inline-flex items-center gap-2 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors self-start sm:self-auto border-b border-emerald-400/40 hover:border-emerald-400 pb-1"
            >
              <span>want_something_like_this?</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <article
                key={project.key}
                role="button"
                tabIndex={0}
                aria-label={`Open case study: ${project.title}`}
                onClick={() => openProject(project.key)}
                onKeyDown={(e) => onCardKey(e, project.key)}
                onMouseMove={spotlight}
                className="spotlight-card reveal-up rounded-2xl p-5 flex flex-col justify-between cursor-pointer group"
                style={reveal(50 + i * 85)}
              >
                <div>
                  <div className="rounded-xl bg-[#0d1017] border border-white/[0.06] p-3 mb-5 overflow-hidden">
                    {project.mock === "movies" ? (
                      <MovieMock title={project.mockTitle} action={project.mockAction} />
                    ) : (
                      <AppMock title={project.mockTitle} action={project.mockAction} />
                    )}
                  </div>
                  <div className="inline-block px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-[10px] text-emerald-400 mb-2">
                    {project.roi}
                  </div>
                  <h3 className="font-mono text-base sm:text-[17px] font-semibold text-white group-hover:text-emerald-300 transition-colors">{project.title}</h3>
                  <p className={`${swapClass} font-mono text-xs leading-relaxed text-zinc-400 mt-2`}>{t(project.blurb)}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.06] space-y-4">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-300">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-2 text-zinc-400">
                      <span className={`w-1.5 h-1.5 rounded-full ${project.dot}`} />
                      <span>{project.status}</span>
                    </span>
                    <span className="inline-flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} live website`}
                          className="text-zinc-300 hover:text-emerald-400 underline underline-offset-4 transition-colors"
                        >
                          Live site ↗
                        </a>
                      )}
                      <span className="text-emerald-400/80 group-hover:text-emerald-300 transition-colors">Read case study →</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ============ TECH STACK ============ */}
        <section id="tech_stack" className="py-16 sm:py-24">
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className={eyebrow}>{"// TECH_STACK"}</p>
              <h2 className="font-mono text-2xl sm:text-[32px] font-semibold text-white tracking-tight">
                Weapons of mass production<span className="cursor-blink text-emerald-400">_</span>
              </h2>
              <p className="font-mono text-xs sm:text-[13px] text-zinc-400 mt-2">
                Click or hover any badge below to inspect my honest developer field notes.
              </p>
            </div>
            <div aria-live="polite" className="px-3.5 py-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] font-mono text-[11px] text-emerald-300 max-w-md">
              <span className="text-zinc-400">field_note:</span> <span>{skillNote}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {stacks.map((stack, i) => {
              const CategoryIcon = stack.icon;
              return (
                <div
                  key={stack.name}
                  onMouseMove={spotlight}
                  className={`spotlight-card reveal-up rounded-2xl p-6 ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}
                  style={reveal(50 + i * 75)}
                >
                  <div className="category-icon-box w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 mb-5">
                    <CategoryIcon className="w-4 h-4" />
                  </div>
                  <h3 className="font-mono text-base font-semibold text-white mb-4">{stack.name}</h3>
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300">
                    {stack.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onMouseEnter={() => setSkillNote(fieldNotes[tag])}
                        onFocus={() => setSkillNote(fieldNotes[tag])}
                        onClick={() => setSkillNote(fieldNotes[tag])}
                        className="tech-pill inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md"
                      >
                        <span className={pillGlyphs[tag].c} aria-hidden="true">{pillGlyphs[tag].g}</span>
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============ EXPERIENCE + EDUCATION ============ */}
        <section id="experience" className="py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-7 reveal-up">
              <p className={eyebrow}>BATTLE SCARS &amp; WINS</p>
              <h2 className="font-mono text-2xl sm:text-[28px] font-semibold text-white tracking-tight">Experience &amp; milestones.</h2>
              <p className="font-mono text-xs sm:text-[13px] text-zinc-400 mt-2 mb-10 leading-relaxed">
                Real production systems maintained, legacy monsters tamed, and 100+ tickets closed.
              </p>

              <div ref={timelineRef} className="relative pl-7 space-y-10">
                <div className="absolute left-[5px] top-2 bottom-2 w-[1.5px] bg-white/[0.08]" />
                <div
                  id="timeline-progress"
                  ref={timelineBarRef}
                  className="absolute left-[5px] top-2 w-[1.5px] bg-gradient-to-b from-emerald-400 to-emerald-400/30"
                  style={{ height: "0%" }}
                />
                {experience.map((job, i) => (
                  <div key={job.title} className="reveal-up relative group" style={reveal(80 + i * 100)}>
                    <span className="absolute -left-7 top-1.5 flex h-3 w-3 items-center justify-center">
                      {job.current && <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/60" />}
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 ring-4 ring-[var(--bg-primary)]" />
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs text-zinc-400">{job.period}</span>
                      <span className="px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] font-mono text-[10px] text-emerald-400">{job.badge}</span>
                    </div>
                    <h3 className="font-mono text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">{job.title}</h3>
                    <p className="font-mono text-xs text-zinc-400 mt-0.5">{job.org}</p>
                    <p className={`${swapClass} font-mono text-xs leading-relaxed text-zinc-400/90 mt-3`}>{t(job.text)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 reveal-up space-y-6" style={reveal(140)}>
              <div>
                <p className={eyebrow}>EDUCATION</p>
                <h2 className="font-mono text-2xl sm:text-[28px] font-semibold text-white tracking-tight">Where I learned to Google effectively.</h2>
                <div onMouseMove={spotlight} className="spotlight-card rounded-2xl p-6 mt-6">
                  <div className="flex items-start gap-4">
                    <div className="category-icon-box shrink-0 w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300">
                      <GradCapIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-zinc-400">Aug 2023</span>
                      <h3 className="font-mono text-sm sm:text-[15px] font-semibold text-white leading-snug mt-1">Bachelor of Science in Information Technology</h3>
                      <p className="font-mono text-xs text-zinc-400 leading-relaxed mt-2">Cebu Technological University · M.J. Cuenco Ave., Cebu City</p>
                    </div>
                  </div>
                </div>
              </div>

              <div onMouseMove={spotlight} className="spotlight-card rounded-2xl p-6">
                <p className="font-mono text-[11px] text-emerald-400 mb-3">{"// CLIENT_CHECKLIST.MD"}</p>
                <ul className="space-y-2 font-mono text-xs text-zinc-300">
                  <li><span className="text-emerald-400">✓</span> Async-friendly (GMT+8 · Cebu City)</li>
                  <li><span className="text-emerald-400">✓</span> Weekly working demos, zero ghosting</li>
                  <li><span className="text-emerald-400">✓</span> Clean Git history &amp; handover docs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ESTIMATOR ============ */}
        <section id="estimator" className="pt-6 pb-20">
          <div onMouseMove={spotlight} className="spotlight-card reveal-up rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-xl">
                <p className={eyebrow}>{"// INTERACTIVE_SCOPE_ESTIMATOR"}</p>
                <h2 className="font-mono text-2xl sm:text-[28px] font-semibold text-white leading-tight">Configure your project &amp; summon Neo</h2>
                <p className="font-mono text-xs sm:text-[13px] text-zinc-400 mt-2">
                  Pick what you’re building and how urgent it is. I’ll calculate the caffeine required and pre-fill your inquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="self-start md:self-auto font-mono text-xs text-zinc-400 hover:text-emerald-400 underline underline-offset-4 transition-colors"
              >
                Prefer a formal PDF resume? Open here ↗
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-mono text-xs">
              <div className="space-y-6">
                <div>
                  <p className="text-zinc-300 mb-2.5">1. What are we building?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {scopeTypes.map((s, i) => (
                      <button key={s.type} type="button" aria-pressed={scopeIdx === i} onClick={() => setScopeIdx(i)} className={`${choice(scopeIdx === i)} px-3.5 py-3`}>
                        <span className="block font-semibold text-[12px]">{s.title}</span>
                        <span className="block text-[11px] text-zinc-400 mt-0.5">{s.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-zinc-300 mb-2.5">2. How fast do you need it?</p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {urgencies.map((u, i) => (
                      <button key={u.urgency} type="button" aria-pressed={urgencyIdx === i} onClick={() => setUrgencyIdx(i)} className={`${choice(urgencyIdx === i)} px-3 py-2.5 text-center`}>
                        <span className="flex items-center justify-center gap-1 font-semibold text-[12px]">
                          {u.title}
                          {u.hot && <span aria-hidden="true">🔥</span>}
                        </span>
                        <span className="block text-[10px] text-zinc-400 mt-0.5">{u.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0b0d12] p-5 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between mb-4 text-[11px]">
                    <span className="text-zinc-400">ESTIMATE_OUTPUT.JSON</span>
                    <span className="text-emerald-400">● READY</span>
                  </div>
                  <dl className="space-y-2.5 text-[12px]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-400">Est. Timeline:</dt>
                      <dd className="text-white font-semibold">{scope.weeks}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-400">Caffeine Required:</dt>
                      <dd className="text-amber-300 font-semibold inline-flex items-center gap-1.5">
                        {cups} Iced Americanos <span aria-hidden="true">☕</span>
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-400">Bug Survival Odds:</dt>
                      <dd className="text-rose-400 font-semibold">0.00%</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-[11px] leading-relaxed text-zinc-400 italic">“{urgency.quip}”</p>
                </div>
                <button type="button" onClick={() => openContact(true)} className={`${primaryBtn} w-full px-5 py-3`}>
                  Lock In This Build With Neo →
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a href="#home" className="font-semibold text-sm">
              <span className="text-emerald-400">~/</span>
              <span className="text-white">neo</span>
              <span className="text-emerald-400">.dev</span>
            </a>
            <span>© 2026 Neo Frank D. Uy · Hand-crafted in Cebu City with zero divs left uncentered.</span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 transition-colors"
          >
            <span>back_to_top</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </button>
        </div>
      </footer>

      {/* ============ PROJECT CASE STUDY ============ */}
      <Modal open={projectOpen} onClose={() => setProjectOpen(false)} label="Project case study" widthClass="max-w-lg">
        <div className="rounded-2xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
            <span className="font-mono text-xs text-emerald-400">{"// CASE_STUDY_SPEC"}</span>
            <CloseButton onClick={() => setProjectOpen(false)} label="Close case study" />
          </div>
          <div className="mt-5 space-y-4">
            <h3 className="font-mono text-lg font-semibold text-white">{modalProject.title}</h3>
            <p className="font-mono text-xs leading-relaxed text-zinc-400">{modalProject.modalDesc}</p>
            <div>
              <p className="font-mono text-[11px] text-zinc-500 mb-2">Business Impact &amp; Architecture:</p>
              <ul className="space-y-1.5 font-mono text-xs text-zinc-300 list-disc list-inside">
                {modalProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2 font-mono text-[10px]">
              {modalProject.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 text-emerald-300">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      {/* ============ CONTACT ============ */}
      <Modal open={contactOpen} onClose={() => setContactOpen(false)} label="Send a project brief" widthClass="max-w-md">
        <div className="rounded-2xl border border-white/10 bg-[var(--bg-card)] p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
            <span className="font-mono text-xs text-emerald-400">$ dispatch_brief --to neo</span>
            <CloseButton onClick={() => setContactOpen(false)} label="Close contact form" />
          </div>
          <form onSubmit={submitContact} className="mt-5 space-y-4 font-mono text-xs">
            <div>
              <label htmlFor="contact-name" className="block text-zinc-400 mb-1.5">your_name_or_company</label>
              <input id="contact-name" name="name" type="text" required placeholder="Alex @ Acme Corp" className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors" />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-zinc-400 mb-1.5">your_email</label>
              <input id="contact-email" name="email" type="email" required placeholder="alex@company.com" className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors" />
            </div>
            <div>
              <label htmlFor="contact-brief" className="block text-zinc-400 mb-1.5">project_brief</label>
              <textarea
                id="contact-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Hi Neo, let's build something awesome..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <button type="button" onClick={() => copyText(EMAIL, `Copied ${EMAIL}`)} className="text-zinc-400 hover:text-emerald-400 underline underline-offset-4 transition-colors">
                Copy direct email
              </button>
              <button type="submit" className="px-5 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-semibold transition-all active:scale-95">
                Send Brief →
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* ============ RESUME ============ */}
      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)} label="Clean resume" widthClass="max-w-2xl" overlayClass="bg-black/80" scroll>
        <div id="resume-printable" className="rounded-2xl border border-white/15 bg-[var(--bg-card)] p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08] print:hidden">
            <span className="font-mono text-xs text-emerald-400">{"// CLEAN_RESUME_VIEW (100% Joke-Free for HR)"}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-mono text-xs font-semibold transition"
              >
                <span aria-hidden="true">🖨</span>
                Print / Save PDF
              </button>
              <CloseButton onClick={() => setResumeOpen(false)} label="Close resume" />
            </div>
          </div>

          <div className="mt-6 space-y-5 font-mono text-xs text-zinc-300 leading-relaxed">
            <header>
              <h2 className="text-xl font-semibold text-white">Neo Frank D. Uy</h2>
              <p className="text-zinc-400 mt-1">Full-Stack Web Developer · Cebu City, Philippines</p>
              <p className="text-zinc-400">Email: {EMAIL} · Portfolio: ~/neo.dev</p>
            </header>
            <section>
              <h3 className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">Professional Summary</h3>
              <p>
                Full-Stack Developer experienced in designing, building, and optimizing production web applications using Laravel, PHP, React, Next.js, TypeScript, Node.js, PostgreSQL, and MySQL. Proven track record of resolving 100+ production tickets, refactoring legacy systems, and delivering responsive user interfaces.
              </p>
            </section>
            <section>
              <h3 className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">Experience</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap justify-between gap-2 text-white font-semibold">
                    <span>Web Developer — Forty Degrees Celsius Inc. (Cebu City)</span>
                    <span className="text-zinc-400 font-normal">Oct 2023 – Present</span>
                  </div>
                  <p className="mt-1">{experience[0].text.corp}</p>
                </div>
                <div>
                  <div className="flex flex-wrap justify-between gap-2 text-white font-semibold">
                    <span>Web Developer Intern — SugboDoc Technologies Inc. (Cebu City)</span>
                    <span className="text-zinc-400 font-normal">Feb 2023 – Sep 2023</span>
                  </div>
                  <p className="mt-1">{experience[1].text.corp}</p>
                </div>
              </div>
            </section>
            <section>
              <h3 className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">Education</h3>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-white font-semibold">B.S. in Information Technology</span>
                <span className="text-zinc-400">Cebu Technological University · Aug 2023</span>
              </div>
            </section>
            <section>
              <h3 className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">Core Technologies</h3>
              <p>React, Next.js, TypeScript, JavaScript, Tailwind CSS, HeroUI, PHP, Laravel, Node.js, REST APIs, PostgreSQL, MySQL, Prisma, Git, Docker, Linux, Vite.</p>
            </section>
          </div>
        </div>
      </Modal>

      {/* ============ TOAST ============ */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 pointer-events-none flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-emerald-500/35 bg-[var(--bg-card)]/95 backdrop-blur-md shadow-xl font-mono text-xs text-emerald-300 transition-all duration-300 ${
          toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
