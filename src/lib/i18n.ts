import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { mg } from "@/content/mg";
import { LOCALES, type Dictionary, type Locale } from "@/content/types";

const dictionaries: Record<Locale, Dictionary> = { fr, en, mg };

export const DEFAULT_LOCALE: Locale = "fr";
export const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
export const localePath = (locale: Locale): string => (locale === DEFAULT_LOCALE ? "/" : `/${locale}/`);
export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
