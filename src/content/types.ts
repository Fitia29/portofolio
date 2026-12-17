export const LOCALES = ["fr", "en", "mg"] as const;
export type Locale = (typeof LOCALES)[number];

export type ProjectId = "tikety" | "asgroupe" | "lumina" | "hikigym" | "bebe-reve";

export interface ProjectText {
  subtitle: string;
  context: string;
  role: string;
  /** Laisser vide tant que le défi n'est pas rédigé : le bloc est alors masqué. */
  challenge?: { title: string; text: string };
}

export interface DatedItem {
  date: string;
  title: string;
  place: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: { about: string; skills: string; experience: string; projects: string; education: string; contact: string };
  a11y: { skip: string; mainMenu: string; menu: string; close: string; language: string; home: string; portrait: string };
  hero: {
    role: string;
    /** Une entrée par ligne affichée. */
    headline: string[];
    intro: string;
    projectsCta: string;
    contactCta: string;
  };
  about: {
    title: string;
    statement: string;
    approach: { title: string; paragraphs: string[] };
    strengths: { title: string; items: string[] };
    goal: { title: string; text: string };
  };
  skills: {
    title: string;
    categories: { frontend: string; languages: string; styling: string; data: string; backend: string; tools: string; mobile: string; design: string };
  };
  projects: { title: string; intro: string; roleLabel: string; codeLabel: string; demoLabel: string; items: Record<ProjectId, ProjectText> };
  experience: {
    /** Une entrée par ligne affichée. */
    title: string[];
    date: string;
    job: string;
    company: string;
    techLabel: string;
    missions: { title: string; text: string }[];
  };
  education: {
    title: string;
    degrees: DatedItem[];
    languages: { title: string; items: { level: string; name: string; language: string }[] };
    certifications: { title: string; items: DatedItem[] };
  };
  contact: { title: string[]; text: string; whatsapp: string; cv: string };
  footer: { location: string; top: string };
}
