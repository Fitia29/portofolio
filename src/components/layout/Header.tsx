"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { MagneticLink } from "@/components/ui/MagneticLink";
import type { Dictionary, Locale } from "@/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface Props {
  locale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
}

export function Header({ locale, nav, a11y }: Props) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  // L'en-tête s'efface en descendant et revient dès que l'on remonte.
  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(value - previous) < 4) return;
    setHidden(value > previous && value > 240);
  });

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const links = [
    { href: "#apropos", label: nav.about },
    { href: "#competences", label: nav.skills },
    { href: "#experience", label: nav.experience },
    { href: "#projets", label: nav.projects },
    { href: "#formation", label: nav.education },
  ];

  return (
    <m.header
      initial={false}
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      onFocus={() => setHidden(false)}
      className="gutter fixed inset-x-0 top-0 z-40 bg-night/60 py-3.5 backdrop-blur-lg"
    >
      <div className="flex items-center justify-between gap-6">
        <a href="#accueil" aria-label={`AF, ${a11y.home}`} className="py-1.5 font-display text-[26px] font-bold tracking-[-.06em]">
          AF
        </a>
        <nav aria-label={a11y.mainMenu} className="hidden nav:block">
          <ul className="flex gap-[clamp(14px,2.2vw,34px)]">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="underline-grow block py-3 text-[15px] whitespace-nowrap text-slate-200">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-5 nav:flex">
          <LanguageSwitcher locale={locale} label={a11y.language} />
          <MagneticLink href="#contact" variant="light" size="sm">
            {nav.contact}
          </MagneticLink>
        </div>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-line px-4.5 text-[15px] font-semibold nav:hidden"
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          {open ? a11y.close : a11y.menu}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden nav:hidden"
          >
            <nav aria-label={a11y.mainMenu}>
              <ul className="pt-4 pb-2">
                {[...links, { href: "#contact", label: nav.contact }].map((link, i) => (
                  <m.li key={link.href} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.06 * i }}>
                    <a href={link.href} onClick={() => setOpen(false)} className="block py-2.5 font-display text-[28px] font-medium">
                      {link.label}
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
            <div className="-ml-3.5 pb-2">
              <LanguageSwitcher locale={locale} label={a11y.language} />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
