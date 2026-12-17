import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";

export function Footer({ text }: { text: Dictionary["footer"] }) {
  return (
    <footer className="gutter relative flex flex-wrap items-center justify-between gap-4 pb-9 text-[15px] text-fog fit:h-21 fit:pb-5">
      <p className="py-3">
        © {new Date().getFullYear()} {site.firstNames} {site.lastName}. {text.location}.
      </p>
      <a href="#accueil" className="text-link flex items-center gap-2 py-3">
        {text.top}
        <ArrowUp size={16} aria-hidden="true" />
      </a>
    </footer>
  );
}
