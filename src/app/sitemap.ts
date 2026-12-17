import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { LOCALES } from "@/content/types";
import { localePath } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${site.url}${localePath(l)}`]));
  return LOCALES.map((locale) => ({ url: `${site.url}${localePath(locale)}`, alternates: { languages } }));
}
