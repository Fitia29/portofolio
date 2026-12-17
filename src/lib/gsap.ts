"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Conditions partagées : aucune animation si le visiteur a demandé moins de mouvement. */
export const MEDIA = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(prefers-reduced-motion: no-preference) and (min-width: 901px)",
  mobile: "(prefers-reduced-motion: no-preference) and (max-width: 900px)",
  /** Projets à l'horizontale : seulement si l'écran est assez large et assez haut. */
  horizontal: "(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 600px)",
  stacked:
    "(prefers-reduced-motion: no-preference) and (max-width: 900px), (prefers-reduced-motion: no-preference) and (max-height: 599px)",
  pointer: "(prefers-reduced-motion: no-preference) and (min-width: 901px) and (pointer: fine)",
} as const;

/** Une section = un écran (même condition que la variante `fit` de globals.css). */
export const FIT = "(min-width: 901px) and (min-height: 600px)";

export { gsap, ScrollTrigger, useGSAP };
