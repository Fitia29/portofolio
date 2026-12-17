import { LOCALES, type Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

const NAMES: Record<Locale, string> = { fr: "Français", en: "English", mg: "Malagasy" };

/** Liens classiques : chaque langue est une page à part entière, rechargée avec ses propres animations. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex">
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={localePath(l)}
              hrefLang={l}
              lang={l}
              aria-label={`${l.toUpperCase()}, ${NAMES[l]}`}
              aria-current={l === locale ? "page" : undefined}
              className="grid size-11 place-items-center text-sm font-medium text-fog uppercase decoration-violet-light decoration-2 underline-offset-6 transition-colors hover:text-paper aria-[current]:text-paper aria-[current]:underline"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
