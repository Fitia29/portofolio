import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Cursor } from "@/components/ui/Cursor";
import { Thread } from "@/components/ui/Thread";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/lib/i18n";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${site.firstNames} ${site.lastName}`,
    jobTitle: t.hero.role,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
  };

  return (
    <MotionProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a
        href="#contenu"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-paper px-5 py-3 font-semibold text-night focus:translate-y-0"
      >
        {t.a11y.skip}
      </a>
      <Header locale={locale} nav={t.nav} a11y={t.a11y} />
      <div className="relative">
        <Thread />
        <main id="contenu" tabIndex={-1} className="outline-none">
          <Hero text={t.hero} portraitAlt={t.a11y.portrait} />
          <About text={t.about} />
          <Skills text={t.skills} />
          <Experience text={t.experience} />
          <Projects text={t.projects} />
          <Education text={t.education} />
          <Contact text={t.contact} />
        </main>
        <Footer text={t.footer} />
      </div>
      <Cursor />
      <SmoothScroll />
    </MotionProvider>
  );
}
