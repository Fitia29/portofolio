import type { ProjectId } from "./types";

/** Informations communes aux trois langues. */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  lastName: "Rakotoarimalala",
  firstNames: "Ambinintsoa Fitia",
  email: "fitia.rakotoar@gmail.com",
  whatsapp: "https://wa.me/261328438358",
  linkedin: "https://www.linkedin.com/in/ambinintsoa-fitia-rakotoarimalala-87b5293a0",
  github: "https://github.com/Fitia29",
  /** Déposer le PDF dans `public/` puis écrire par exemple "/cv-fitia.pdf" : le bouton apparaît. */
  cv: null as string | null,
} as const;

export interface Project {
  id: ProjectId;
  name: string;
  technologies: string[];
  /** Couleur de fond du visuel. */
  color: string;
  /** Capture dans `public/images/`, avec ses dimensions. Sans capture, le nom du projet est affiché. */
  image?: { src: string; width: number; height: number };
  code?: string;
  demo?: string;
  /** `false` masque le projet sur tout le site. */
  published: boolean;
}

export const projects: Project[] = [
  {
    id: "tikety",
    name: "Tikety",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "TanStack Query", "Axios"],
    color: "#8B5CF6",
    image: { src: "/images/tikety.webp", width: 1600, height: 707 },
    // Obtenir l'accord d'AllForOne avant la mise en ligne (nom, capture, code).
    published: true,
  },
  {
    id: "asgroupe",
    name: "A&S Groupe France",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "TanStack Query", "MSW", "Framer Motion"],
    color: "#38BDF8",
    image: { src: "/images/asgroupe.webp", width: 1600, height: 764 },
    published: true,
  },
  {
    id: "lumina",
    name: "Lumina",
    technologies: ["Django", "Python", "SQLite", "HTML", "Tailwind CSS", "JavaScript", "Chart.js"],
    color: "#F8FAFC",
    image: { src: "/images/lumina.webp", width: 1600, height: 761 },
    code: "https://github.com/Fitia29/Lumina-biblio",
    published: true,
  },
  {
    id: "hikigym",
    name: "HikiGym",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    color: "#A78BFA",
    image: { src: "/images/hikigym.webp", width: 1600, height: 768 },
    published: true,
  },
  {
    id: "bebe-reve",
    name: "Bébé Rêve",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    color: "#8FD9FB",
    image: { src: "/images/bebe-reve.webp", width: 1600, height: 762 },
    published: true,
  },
];

/** Technologies par catégorie, dans l'ordre des colonnes. */
export const skills = {
  frontend: ["React", "Next.js"],
  languages: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "HTML", "CSS"],
  styling: ["Tailwind CSS", "shadcn/ui", "Framer Motion"],
  data: ["React Hook Form", "Zod", "TanStack Query", "Axios", "API REST", "MSW"],
  backend: ["Django", "Laravel", "MySQL", "PostgreSQL", "SQLite"],
  mobile: ["React Native", "Flutter"],
  tools: ["Git", "GitHub", "GitLab"],
  design: ["Figma", "Bubble.io"],
} as const;

/** Technologies utilisées pendant le stage, tous projets confondus. */
export const experienceTechnologies = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "TanStack Query", "Axios", "MSW", "Framer Motion",
];

export const marquee = ["React", "Next.js", "TypeScript", "Tailwind CSS"];
