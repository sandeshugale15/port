import { Project, Skill, Experience } from './types';

export const PROFILE = {
  name: "Alex Dev",
  title: "Senior Full Stack Engineer & AI Specialist",
  about: "I build accessible, pixel-perfect, and performant web experiences. With a deep focus on React, TypeScript, and Generative AI integration, I turn complex problems into elegant solutions.",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 90 },
  { name: "Tailwind CSS", category: "Frontend", level: 95 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "Python", category: "Backend", level: 80 },
  { name: "Google Gemini API", category: "AI/ML", level: 90 },
  { name: "Docker / K8s", category: "Tools", level: 75 },
  { name: "PostgreSQL", category: "Backend", level: 85 },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "EcoTrack Analytics",
    description: "A real-time dashboard for monitoring environmental sensors using WebSocket and D3.js visualization.",
    tags: ["React", "D3.js", "WebSocket", "Node.js"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "AI Content Generator",
    description: "An automated marketing copy generator utilizing the Gemini API with custom fine-tuning prompts.",
    tags: ["Next.js", "Gemini API", "Tailwind", "Redis"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "CryptoVault",
    description: "Secure simplified DeFi wallet interface with Web3 integration and transaction history graphing.",
    tags: ["TypeScript", "Ethers.js", "Recharts", "Framer Motion"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "TechNova Inc.",
    period: "2021 - Present",
    description: "Leading the frontend team in migrating legacy monolithic architecture to micro-frontends. Improved site performance by 40%."
  },
  {
    role: "Software Developer",
    company: "Creative Solutions",
    period: "2018 - 2021",
    description: "Developed and maintained multiple e-commerce platforms serving over 100k monthly active users."
  }
];
