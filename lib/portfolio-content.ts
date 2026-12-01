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
  group: "Independent" | "Anervea Data Labs" | "United We Care";
  link?: string;
};

export type ToolkitGroup = {
  title: string;
  items: string[];
};

export const heroTitles = [
  "Senior Software Engineer",
  "React & Next.js Developer",
  "Full-Stack AI Engineer",
];

export const statTargets = { years: 3, users: 3000, rerender: 80 };

export const heroParagraph =
  "Senior Software Engineer with 3+ years building scalable web and mobile applications in React, Next.js, TypeScript, and React Native. Experienced across the stack, from performant UIs and state management (Redux, Zustand) to Node/Express APIs and PostgreSQL/Supabase. Builds LLM-powered features, including multi-agent architectures with SQL and RAG agents for querying domain data.";

export const experience: ExperienceEntry[] = [
  {
    index: "01",
    role: "Senior Software Engineer",
    company: "Zensar Technologies · Pune, Maharashtra",
    dates: "Nov 2026 – Present",
    bullets: [
      "Frontend engineer on a large-scale enterprise retail platform for a leading US retailer, building with React in a micro-frontend architecture.",
      "Developing UI against the ARC design model and documenting components in Storybook.",
    ],
  },
  {
    index: "02",
    role: "Front-End Developer",
    company: "Anervea Data Labs · Pune, Maharashtra",
    dates: "Jul 2025 – Nov 2026",
    bullets: [
      "Own the front-end architecture across 2 mobile apps and 3 web applications for enterprise workflow platforms, working solo and in small teams, using Next.js and TypeScript.",
      "Built global state systems with Redux and Zustand, cutting unnecessary component re-renders by ~80% and keeping complex data flows fast.",
      "Drive UI/UX quality through repeated rounds of optimization, bug fixes, and refactoring covering bundle size, load time, and design consistency.",
    ],
  },
  {
    index: "03",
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
    kicker: "Research project",
    title: "Clinical Trial Matching Agent",
    description:
      "AI agent that matches cancer patients to ~2,300 lung cancer trials using hybrid vector + keyword retrieval, checking each eligibility rule as pass, fail or unknown. Every verdict cites the exact sentence in the patient note, scoring 79% F1 on the TREC 2021 benchmark.",
    tags: ["LangGraph", "RAG", "FastAPI", "pgvector", "Next.js"],
    flagship: true,
    group: "Independent",
  },
  {
    kicker: "Independent project",
    title: "BudgetApp — AI-Powered Budget Tracker",
    description:
      "Full-stack mobile budget tracker: React Native/Expo + NativeWind frontend, Node/Express + Supabase backend, JWT auth. Zero-effort transaction capture via voice (Groq Whisper + LLaMA 3.3 70B) and SMS parsing (Gemini 2.0 Flash) with duplicate detection.",
    tags: ["React Native", "Supabase", "Gemini", "Groq"],
    flagship: true,
    group: "Independent",
  },
  {
    kicker: "Independent project",
    title: "Talk to Docx — Agentic Document Q&A System",
    description:
      "Dual-pipeline query router that sends tabular questions to a code-generation-and-validation pipeline and unstructured ones to vector retrieval. Supports .xlsx, .pdf, .docx, .txt and .json, with per-conversation and long-term session memory.",
    tags: ["LLM agents", "RAG", "Embeddings", "Python"],
    flagship: true,
    group: "Independent",
  },
  {
    kicker: "Anervea Data Labs",
    title: "AlfaTRx — Biopharma Analytics AI Chatbot",
    description:
      "Built across the stack: backend APIs and LLM pipelines that turn natural-language queries into dynamic Highcharts analytics, plus the React Native app used by 3,000+ pharma field reps. Cut API latency from 2s to 300ms with TanStack Query and redesigned the chat experience around user-psychology principles.",
    tags: ["React Native", "TanStack Query", "LLM pipelines", "Highcharts"],
    flagship: true,
    group: "Anervea Data Labs",
  },
  {
    kicker: "Anervea Data Labs",
    title: "SETHI — Global Expert Recruitment & Interview Platform",
    description:
      "Built role-based access control across the stack for 5 user roles, plus the interview room's frontend: a precheck-to-room state machine, a participant connection hook and a live video tile grid. Also built project, expert-shortlisting and call-scheduling workflows.",
    tags: ["React", "RBAC", "REST", "WebRTC video"],
    flagship: true,
    group: "Anervea Data Labs",
    link: "https://sethi.grgonline.com",
  },
  {
    kicker: "Anervea Data Labs",
    title: "Tattvan — E-Clinic Platform for Rural Areas",
    description:
      "Online clinic platform that connects rural patients to doctors. Built the admin dashboard and frontend with Next.js, TypeScript and Tailwind CSS, using TanStack Query for server data and Redux for state.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Redux"],
    flagship: true,
    group: "Anervea Data Labs",
  },
  {
    kicker: "United We Care",
    title: "UWC App with Stella AI Chatbot",
    description:
      "Cross-platform React Native app with AI-powered chat, content suggestions, and expert booking in one place. Real-time data visualizations with GenAI-powered insights, with load times improved by 50% via code splitting and lazy loading.",
    tags: ["React Native", "GenAI", "Firebase", "Zustand"],
    flagship: true,
    group: "United We Care",
    link: "https://play.google.com/store/apps/details?id=com.UnitedFor.Her&hl=en",
  },
  {
    kicker: "Web",
    title: "UWC Programs Web App",
    description:
      "Mental-health learning platform with 25+ self-paced programs, built with Next.js, TypeScript, Tailwind CSS and shadcn/ui, with Zustand managing filter and program state. Category and free/paid filters help users find the right program for stress, anxiety, burnout, grief and more.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand"],
    flagship: true,
    group: "United We Care",
    link: "https://programs.unitedwecare.com/",
  },
  {
    kicker: "Web",
    title: "UWC Community PWA Web App",
    description:
      "Led a team of 3 to build a community PWA where mental-health professionals connect across clubs and categories, using Next.js, TypeScript, Tailwind CSS and shadcn/ui, with Zustand for state management.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand"],
    flagship: true,
    group: "United We Care",
    link: "https://community.unitedwecare.com/community",
  },
];

export const toolkitGroups: ToolkitGroup[] = [
  {
    title: "Frontend & Styling",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Highcharts"],
  },
  {
    title: "Architecture & Design Systems",
    items: ["Micro-frontend Architecture", "Storybook", "ARC UI", "Open UI"],
  },
  {
    title: "State, Data & Mobile",
    items: ["Redux Toolkit", "Zustand", "TanStack Query", "React Native", "Expo"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Express", "FastAPI", "REST", "GraphQL", "MongoDB", "PostgreSQL", "SQL", "Redis", "Docker", "Python"],
  },
  {
    title: "AI & LLM",
    items: [
      "LLMs", "LLaMA", "AI Agents", "LangChain", "LangGraph", "LangSmith", "RAG", "Vectorless RAG",
      "Multi-Agent Orchestration", "Embeddings", "Pinecone", "ChromaDB", "Transformers", "Prompt Engineering",
    ],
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
