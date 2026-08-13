export interface Stat {
  label: string;
  value: string;
  icon: string;
}

export const stats: Stat[] = [
  { label: "Projects shipped", value: "3 live apps", icon: "🚀" },
  { label: "Stack", value: "Next.js · MongoDB", icon: "⚡" },
  { label: "Status", value: "Open to opportunities", icon: "✅" },
  { label: "Based in", value: "Mumbai, India", icon: "📍" },
];

export interface Project {
  emoji: string;
  name: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    emoji: "🎯",
    name: "Job Tracker",
    description:
      "Full stack Kanban app to track job applications. Google OAuth, drag and drop between status columns, real-time stats dashboard, and a profile system. Built end to end with auth, database, and protected API routes.",
    tags: ["Next.js 14", "TypeScript", "MongoDB", "NextAuth", "Tailwind"],
    liveUrl: "https://job-tracker-seven-psi.vercel.app",
    githubUrl: "https://github.com/Osaragii/job-tracker",
  },
  {
    emoji: "🍜",
    name: "Kumo Ramen",
    description:
      "Restaurant website with a live reservation system. Every booking automatically sends a WhatsApp notification to the owner via Twilio and logs the reservation to Google Sheets in real time.",
    tags: ["Next.js", "Twilio API", "Google Sheets", "Tailwind"],
    liveUrl: "https://kumo-ramen.vercel.app",
    githubUrl: "https://github.com/Osaragii",
  },
  {
    emoji: "✉️",
    name: "MailForge",
    description:
      "AI-powered cold email generator. Enter your product, target audience, and tone — Llama 3.3 generates a personalised sales email in seconds. Server-side API keeps credentials secure.",
    tags: ["Next.js", "Groq API", "Llama 3.3", "Tailwind"],
    liveUrl: "https://mailforge-iota.vercel.app",
    githubUrl: "https://github.com/Osaragii",
  },
];

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
  },
  {
    label: "Frameworks",
    skills: ["Next.js", "React", "Node.js", "FastAPI", "Tailwind CSS"],
  },
  {
    label: "Databases & APIs",
    skills: ["MongoDB", "PostgreSQL", "REST APIs", "NextAuth", "Groq"],
  },
  {
    label: "Tools & Platforms",
    skills: ["Git", "GitHub", "Vercel", "Figma", "Twilio", "Docker"],
  },
];

export interface AboutDetail {
  icon: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export const aboutDetails: AboutDetail[] = [
  { icon: "📍", label: "Location", value: "Mumbai, Maharashtra, India" },
  {
    icon: "🎓",
    label: "Education",
    value: "B.Tech CS — Gandhi Engineering College",
  },
  {
    icon: "📧",
    label: "Email",
    value: "dev.dalai2609@gmail.com",
    href: "mailto:dev.dalai2609@gmail.com",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/devashish-dalai",
    href: "https://linkedin.com/in/devashish-dalai",
    external: true,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/Osaragii",
    href: "https://github.com/Osaragii",
    external: true,
  },
  { icon: "✅", label: "Status", value: "Available immediately" },
];
