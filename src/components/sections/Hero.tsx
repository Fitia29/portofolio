"use client";

import Image from "next/image";
import { useRef } from "react";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { MaskLine } from "@/components/ui/SplitText";
import { ThreadMarker } from "@/components/ui/Thread";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";

/** Demi-anneau : une moitié passe derrière la photo, l'autre devant. */
function Orbit({ half }: { half: "back" | "front" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 542" className="absolute inset-0 size-full overflow-visible">
      <path
        data-orbit={half}
        data-intro
        pathLength={1}
        transform="rotate(-13 260 340)"
        d={half === "back" ? "M-62 340 A322 88 0 0 1 582 340" : "M582 340 A322 88 0 0 1 -62 340"}
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero({ text, portraitAlt }: { text: Dictionary["hero"]; portraitAlt: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      const orbit = (timeline: gsap.core.Timeline, at: number) =>
        timeline
          .fromTo("[data-orbit=back]", { strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.in" }, at)
          .fromTo("[data-orbit=front]", { strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" }, at + 0.8);

      mm.add(MEDIA.desktop, () => {
        const intro = gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-letter]", { yPercent: 120, rotate: 14, opacity: 0, duration: 1.2, stagger: 0.045 })
          .from("[data-line]", { yPercent: 115, duration: 1.1, stagger: 0.09 }, 0.35)
          .from("[data-panel]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" }, 0.2)
          .from("[data-portrait]", { yPercent: 60, opacity: 0, scale: 1.12, duration: 1.4 }, 0.65)
          .from("[data-fade]", { y: 34, opacity: 0, duration: 1, stagger: 0.12 }, 0.8);
        orbit(intro, 1);

        gsap.to("[data-name]", {
          yPercent: -34,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        });
      });

      // Mobile : le texte est animé en CSS dès le premier affichage (globals.css),
      // et la photo, placée plus bas, quand elle arrive à l'écran.
      mm.add(MEDIA.mobile, () => {
        const portrait = gsap
          .timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: "[data-panel]", start: "top 88%" } })
          .from("[data-panel]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" })
          .from("[data-portrait]", { yPercent: 60, opacity: 0, duration: 1.2 }, 0.4);
        orbit(portrait, 0.9);
      });
      section.dataset.ready = "";

      // Les lettres du nom s'écartent sous le curseur.
      mm.add(MEDIA.pointer, () => {
        const letters = gsap.utils.toArray<HTMLElement>("[data-lift]").map((el) => ({
          el,
          lift: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" }),
        }));
        const move = (event: PointerEvent) => {
          if (window.scrollY > window.innerHeight) return;
          for (const { el, lift } of letters) {
            const box = el.getBoundingClientRect();
            const distance = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2);
            lift(-46 * Math.max(0, 1 - distance / 260));
          }
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="accueil" className="gutter fit:h-svh fit:pt-21 fit:pb-[calc(var(--u)*2.4)] relative pt-24 pb-[clamp(72px,8vw,120px)] fit:flex fit:flex-col">
      <h1 className="font-display leading-[.95] font-bold tracking-[-.045em]">
        <span className="sr-only">
          {site.lastName} {site.firstNames}
        </span>
        <span aria-hidden="true">
          <span data-name data-intro className="block text-[11.6vw] fit:text-[min(11.6vw,22svh)] whitespace-nowrap">
            {Array.from(site.lastName).map((letter, i) => (
              <span key={i} data-lift className="inline-block">
                <span data-letter className="inline-block">
                  {letter}
                </span>
              </span>
            ))}
          </span>
          <span data-intro className="mt-[.18em] block text-[clamp(30px,5.2vw,108px)] fit:mt-[.08em] fit:text-[calc(var(--u)*4.6)] font-medium tracking-[-.035em] text-violet-light">
            <MaskLine>{site.firstNames}</MaskLine>
          </span>
        </span>
      </h1>

      <div className="grid items-end gap-[8vw] desk:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] fit:min-h-0 fit:flex-1 fit:grid-rows-[minmax(0,1fr)] fit:gap-[4vw]">
        <div className="flex flex-col items-start gap-7.5 pt-10 fit:gap-[calc(var(--u)*1.6)] fit:self-center fit:pt-0">
          <p data-intro className="font-display text-[clamp(20px,1.7vw,26px)] fit:text-[calc(var(--u)*1.7)] font-medium">
            <MaskLine>{text.role}</MaskLine>
          </p>
          <p data-intro className="font-display text-[clamp(24px,3.1vw,50px)] fit:text-[calc(var(--u)*3.1)] leading-[1.14] font-medium tracking-[-.025em]">
            {text.headline.map((line) => (
              <MaskLine key={line}>{line} </MaskLine>
            ))}
          </p>
          <p data-intro data-fade className="copy max-w-[33em] text-mist">
            {text.intro}
          </p>
          <div data-intro data-fade className="flex flex-wrap gap-3.5">
            <MagneticLink href="#projets">{text.projectsCta}</MagneticLink>
            <MagneticLink href="#contact" variant="ghost">
              {text.contactCta}
            </MagneticLink>
            <div className="flex gap-7 w-full pt-3 fit:ml-3 fit:w-auto fit:pt-0 fit:items-center">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-link py-2.5">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-link py-2.5">
              LinkedIn
            </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-6 aspect-[720/750] w-full max-w-95 desk:mt-[-7.2vw] desk:max-w-none fit:mt-0 fit:mr-[calc(var(--u)*2.5)] fit:h-[min(calc(100%+var(--u)*5),38.5vw)] fit:w-auto fit:self-end fit:justify-self-end">
          <div
            data-panel
            data-intro
            className="absolute inset-x-0 top-[20%] bottom-0 bg-[linear-gradient(200deg,#a78bfa_10%,#8b5cf6_55%,#38bdf8_130%)]"
          />
          <Orbit half="back" />
          <div className="absolute inset-0 overflow-hidden">
            <Image
              data-portrait
              data-intro
              src="/images/portrait-720.webp"
              alt={portraitAlt}
              width={720}
              height={750}
              priority
              className="size-full object-cover object-top"
            />
          </div>
          <Orbit half="front" />
          <ThreadMarker className="bottom-0 left-[62%] w-0" />
        </div>
      </div>
    </section>
  );
}
