export type ExperienceEntry = {
  index: string;
  role: string;
  company: string;
  dates: string;
  bullets: string[];
};

export type ProjectEntry = {
  kicker: string;
  title: string;
  description: string;
  tags: string[];
  flagship: boolean;
  link?: string;
};

export type ToolkitGroup = {
  title: string;
  items: string[];
};

export const heroTitles = [
  "Frontend Engineer",
  "React & Next.js Developer",
  "Full-Stack AI Engineer — in progress",
];

export const statTargets = { years: 2.5, users: 3000, rerender: 80 };

export const heroParagraph =
  "Frontend engineer with 2.5+ years building scalable web and mobile apps in React, Next.js, and React Native — now moving into full-stack AI engineering. Recently shipped BudgetApp end-to-end: React Native frontend, Node/Express + Supabase backend, and Gemini/Groq-powered transaction capture.";

export const experience: ExperienceEntry[] = [
  {
    index: "01",
    role: "Front-End Developer",
    company: "Anervea Data Labs · Pune, Maharashtra",
    dates: "Jul 2025 – Present",
    bullets: [
      "Own the front-end architecture across 2 mobile apps and 3 web applications for enterprise workflow platforms, working solo and in small teams, using Next.js and TypeScript.",
      "Built global state systems with Redux and Zustand, cutting unnecessary component re-renders by ~80% and keeping complex data flows fast.",
      "Drive UI/UX quality through repeated rounds of optimization, bug fixes, and refactoring covering bundle size, load time, and design consistency.",
    ],
  },
  {
    index: "02",
    role: "Front-End Developer",
    company: "United We Care · Gurugram, Haryana",
    dates: "Oct 2023 – Apr 2025",
    bullets: [
      "Delivered cross-platform mobile apps with React Native and Expo, keeping feature parity and stable behavior across iOS and Android.",
      "Improved load times and responsiveness through lazy loading and bundle optimization.",
      "Partnered with frontend and backend teams to ship complex features into production while keeping the architecture and Git workflow clean.",
    ],
  },
];

export const projects: ProjectEntry[] = [
  {
    kicker: "Independent project",
    title: "BudgetApp — AI-Powered Budget Tracker",
    description:
      "Full-stack mobile budget tracker: React Native/Expo + NativeWind frontend, Node/Express + Supabase backend, JWT auth. Zero-effort transaction capture via voice (Groq Whisper + LLaMA 3.3 70B) and SMS parsing (Gemini 2.0 Flash) with duplicate detection.",
    tags: ["React Native", "Supabase", "Gemini", "Groq"],
    flagship: true,
  },
  {
    kicker: "Anervea Data Labs",
    title: "AI-Powered Chat Application",
    description:
      "Data-intensive React Native app serving 3,000+ users with sub-2-second load times and responsive Highcharts dashboards. Built 4–5 interactive data visualizations, including world map and country-level views.",
    tags: ["Next.js", "Redux", "Zustand", "Highcharts"],
    flagship: true,
  },
  {
    kicker: "United We Care",
    title: "AI-Integrated Chat Application",
    description:
      "Real-time data visualizations with GenAI-powered insights, improving load times by 50% via code splitting and lazy loading. Also built and redesigned Programs, a learning content platform, single-handedly.",
    tags: ["React", "GenAI", "Code splitting"],
    flagship: true,
  },
  {
    kicker: "Mobile",
    title: "Organization Mobile Application",
    description:
      "Cross-platform companion app with AI-powered chat, content suggestions, and expert booking in one place.",
    tags: ["React Native", "Firebase", "Zustand"],
    flagship: false,
    link: "https://play.google.com/store/apps/details?id=com.UnitedFor.Her&hl=en",
  },
  {
    kicker: "Web",
    title: "Programs Webapp",
    description:
      "A platform to find and join mental-health programs suited to individual needs.",
    tags: ["Next.js", "TypeScript", "Shadcn UI"],
    flagship: false,
    link: "https://programs.unitedwecare.com/",
  },
  {
    kicker: "Web",
    title: "Community Platform",
    description:
      "A community space for mental-health professionals to connect across clubs and categories.",
    tags: ["Next.js", "TypeScript", "Zustand"],
    flagship: false,
    link: "https://community.unitedwecare.com/community",
  },
];

export const toolkitGroups: ToolkitGroup[] = [
  {
    title: "Frontend & Styling",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Framer Motion", "Highcharts"],
  },
  {
    title: "State, Data & Mobile",
    items: ["Redux Toolkit", "Zustand", "TanStack Query", "React Native", "Expo"],
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "Express", "REST", "GraphQL", "MongoDB", "MySQL"],
  },
  {
    title: "AI & LLM",
    items: ["Python", "Gemini API", "Prompt Eng.", "LangChain"],
  },
];

export const education = {
  degree: "B.Tech, Computer Science Engineering (AI & DS)",
  school: "Panipat Institute of Engineering & Technology, Panipat, Haryana",
  years: "2020–2024",
  gpa: "CGPA 8.5",
};

export const contactInfo = {
  email: "dawarmuskan4@gmail.com",
  phone: "+91 9354712356",
  phoneHref: "+919354712356",
  location: "Pune, Maharashtra, India",
  linkedin: "https://linkedin.com/in/dawarmuskan4",
  github: "https://github.com/dawarmuskan4",
};
