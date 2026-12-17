import {
  siAxios, siChartdotjs, siCss, siDjango, siFigma, siFlutter, siFramer, siGit, siGithub, siGitlab, siHtml5, siJavascript, siLaravel,
  siMockserviceworker, siMysql, siNextdotjs, siOpenjdk, siPhp, siPostgresql, siPython, siReact, siReacthookform, siReactquery,
  siShadcnui, siSqlite, siTailwindcss, siTypescript, siZod,
} from "simple-icons";

interface TechIcon {
  path: string;
  /** Couleur de la marque, ou version claire quand l'originale serait illisible sur fond sombre. */
  color: string;
}

const PAPER = "#F8FAFC";
const brand = (icon: { path: string; hex: string }, color = `#${icon.hex}`): TechIcon => ({ path: icon.path, color });

/** Icônes génériques (24 × 24) pour les technologies sans logo disponible. */
const API: TechIcon = {
  path: "M8 3H7a3 3 0 0 0-3 3v3.2c0 .9-.6 1.6-1.5 1.8v2c.9.2 1.5.9 1.5 1.8V18a3 3 0 0 0 3 3h1v-2H7a1 1 0 0 1-1-1v-3.2c0-1.1-.5-2.1-1.3-2.8.8-.7 1.3-1.7 1.3-2.8V6a1 1 0 0 1 1-1h1V3Zm8 0h1a3 3 0 0 1 3 3v3.2c0 .9.6 1.6 1.5 1.8v2c-.9.2-1.5.9-1.5 1.8V18a3 3 0 0 1-3 3h-1v-2h1a1 1 0 0 0 1-1v-3.2c0-1.1.5-2.1 1.3-2.8-.8-.7-1.3-1.7-1.3-2.8V6a1 1 0 0 0-1-1h-1V3Zm-5 8h2v2h-2v-2Zm-3 0h1.8v2H8v-2Zm6.2 0H16v2h-1.8v-2Z",
  color: "#38BDF8",
};
const NO_CODE: TechIcon = {
  path: "M4 3h7v7H4V3Zm9 0h7v7h-7V3ZM4 12h7v7H4v-7Zm12.5 0a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
  color: "#A78BFA",
};

export const techIcons: Record<string, TechIcon> = {
  React: brand(siReact),
  "React Native": brand(siReact),
  "Next.js": brand(siNextdotjs, PAPER),
  TypeScript: brand(siTypescript),
  JavaScript: brand(siJavascript),
  Python: brand(siPython, "#5A9FD4"),
  HTML: brand(siHtml5),
  CSS: brand(siCss, "#A97BE0"),
  "Tailwind CSS": brand(siTailwindcss),
  "shadcn/ui": brand(siShadcnui, PAPER),
  "Framer Motion": brand(siFramer, "#5C92FF"),
  "React Hook Form": brand(siReacthookform),
  Zod: brand(siZod),
  "TanStack Query": brand(siReactquery),
  Axios: brand(siAxios, "#9B7BFF"),
  "API REST": API,
  MSW: brand(siMockserviceworker),
  Django: brand(siDjango, "#4FB286"),
  SQLite: brand(siSqlite, "#6FB6E0"),
  "Chart.js": brand(siChartdotjs),
  Git: brand(siGit),
  GitHub: brand(siGithub, PAPER),
  GitLab: brand(siGitlab),
  PHP: brand(siPhp),
  Java: brand(siOpenjdk, "#F0A04B"),
  Laravel: brand(siLaravel),
  MySQL: brand(siMysql),
  PostgreSQL: brand(siPostgresql, "#6C8FF0"),
  Flutter: brand(siFlutter, "#54C5F8"),
  Figma: brand(siFigma),
  "Bubble.io": NO_CODE,
};
