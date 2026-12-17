import type { ReactNode } from "react";
import type { Locale } from "@/content/types";

/** Active les animations avant l'affichage, sauf si le visiteur demande moins de mouvement. */
const ENABLE_ANIMATIONS = `if(matchMedia("(prefers-reduced-motion: no-preference)").matches)document.documentElement.classList.add("anim")`;

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: ENABLE_ANIMATIONS }} />
        {children}
      </body>
    </html>
  );
}
