import type {
  ContactInfo,
  Passion,
  SkillInfo,
  TypewriteSettings,
} from "../types/common";
import { FiGithub } from "react-icons/fi";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiGit,
  SiTailwindcss,
  SiPrisma,
} from "react-icons/si";
import type { Project } from "../types/project";
import { Phone, Mail, MapPin, Send, Briefcase, BookOpen } from "lucide-react";

export const CONTACT_INFO: Record<string, ContactInfo> = {
  email: {
    title: "Email",
    link: "ont0sha@proton.me",
    icon: Mail,
  },
  github: {
    title: "GitHub",
    link: "https://github.com/ont0sha",
    icon: FiGithub,
  },
  phone: {
    title: "Phone",
    text: "+7 (996) 241-40-24",
    icon: Phone,
  },
  hh: {
    title: "HeadHunter",
    link: "https://hh.ru/resume/7b8f3cfff1",
    icon: Briefcase,
  },
  location: {
    title: "Location",
    text: "Russia, Perm",
    icon: MapPin,
  },
  telegram: { title: "Telegram", link: "https://t.me/ont0sha", icon: Send },
};

export const SOCIALS: ContactInfo[] = [
  CONTACT_INFO.github,
  CONTACT_INFO.telegram,
  CONTACT_INFO.hh,
  CONTACT_INFO.email,
];

export const MAIN_CONTACTS: ContactInfo[] = [
  CONTACT_INFO.email,
  CONTACT_INFO.phone,
  CONTACT_INFO.location,
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: "LBlog",
    description: "Mardown blog",
    icon: "",
    image: "",
    githubLink: "",
    link: "https://github.com/ont0sha/dev-portfolio",
    technologies: ["React", "TypeScript", "Vite", "Tailwindcss"],
  },
  {
    id: 2,
    name: "LMovie",
    description: "TMDB API based movie app",
    image: "/portfolio.png",
    icon: "",
    githubLink: "",
    link: "https://github.com/ont0sha/dev-portfolio",
    technologies: ["React", "TypeScript", "Vite", "Tailwindcss"],
  },
  {
    id: 3,
    name: "LCode",
    description: "Code snippets app",
    image: "",
    icon: "",
    githubLink: "",
    link: "https://github.com/ont0sha/dev-portfolio",
    technologies: ["React", "TypeScript", "Vite", "Tailwindcss"],
  },
];

export const PASSIONS: Passion[] = [
  {
    icon: BookOpen,
    title: "Постоянное обучение",
    description:
      "Изучаю современные технологии и лучшие практики фронтенд-разработки",
  },
  {
    icon: BookOpen,
    title: "Современный стек",
    description: "Работаю с Next.js, TypeScript и TailwindCSS",
  },
  {
    icon: BookOpen,
    title: "Понимание архитектуры",
    description: "Люблю порядок в коде и продуманные решения",
  },
];

export const SKILLS: string[] = ["React", "TypeScript", "Vite", "Tailwindcss"];

export const SKILLS_INFO: SkillInfo[] = [
  { title: "React", icon: SiReact, color: "#61DAFB" },
  { title: "NextJS", icon: SiNextdotjs, color: "#000000" },
  { title: "TypeScript", icon: SiTypescript, color: "#007ACC" },
  { title: "Tailwindcss", icon: SiTailwindcss, color: "#06B6D4" },
  { title: "HTML", icon: SiHtml5, color: "#E34F26" },
  { title: "CSS", icon: SiCss3, color: "#1572B6" },
  { title: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { title: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { title: "Git", icon: SiGit, color: "#F05032" },
];

export const PERSONAL_INFO: Record<string, string> = {
  name: "Антон",
  surname: "Лебедев",
  position: "Frontend Developer",
  description: "Разработчик на React, TypeScript, Vite, Tailwindcss",
  age: "25",
};

export const TYPEWRITE_SETTINGS: TypewriteSettings = {
  typewritePhrases: [
    "html-master",
    "professional stackoverflow copypaster",
    "worst singer you ever heard",
    "reactive react developer",
    "son of my mother",
    "good person",
    "todo-list master",
  ],
  typewriteDelay: 100,
  typewriteDeleteDelay: 100,
  typewriteCursorBlinkDelay: 50,
  typewriteCursor: "|",
};

export const NAVBAR_LINKS = [
  { href: "hero", text: "Главная" },
  { href: "about", text: "Навыки" },
  { href: "work", text: "Проекты" },
  { href: "contacts", text: "Контакты" },
];

export const HERO_SECTION = {
  title: "Антон Лебедев",
  description: "Разработчик на React, TypeScript, Vite, Tailwindcss",
  profile_image: "/public/diploma.png",
};

export const InSearchInfo = {
  free: {
    title: "В поиске работы",
    description: "Доступен для трудоустройства и фриланс-работ",
  },
  busy: {
    title: "Не в поиске",
    description: "Недоступен для трудоустройства и фриланс-работ",
  },
};
