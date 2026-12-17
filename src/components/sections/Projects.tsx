"use client";

import { useRef } from "react";
import { MaskLine } from "@/components/ui/SplitText";
import { projects } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";
import { ProjectPanel } from "./ProjectPanel";

export function Projects({ text }: { text: Dictionary["projects"] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      const rail = track.current;
      if (!section || !rail) return;
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const mm = gsap.matchMedia();

      // Grand écran : la page se fige et les projets passent à l'horizontale.
      mm.add(MEDIA.horizontal, () => {
        const distance = () => rail.scrollWidth - window.innerWidth;
        const slide = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: 0.8 } },
        );
        panels.forEach((panel) => {
          const at = (start: string, end: string) => ({ trigger: panel, containerAnimation: slide, start, end });
          gsap.fromTo(
            panel.querySelector("[data-media]"),
            { clipPath: "inset(14% 46% 14% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { ...at("left 100%", "left 30%"), scrub: true } },
          );
          gsap.fromTo(
            panel.querySelector("[data-shot]"),
            { xPercent: 16, rotate: 5 },
            { xPercent: -16, rotate: -5, ease: "none", scrollTrigger: { ...at("left 100%", "right 0%"), scrub: true } },
          );
          gsap.from(panel.querySelectorAll("[data-line]"), { yPercent: 115, duration: 1, ease: "expo.out", scrollTrigger: at("left 62%", "left 0%") });
          gsap.from(panel.querySelectorAll("[data-text]"), { y: 38, opacity: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", scrollTrigger: at("left 56%", "left 0%") });
        });

        // Au clavier, la page avance jusqu'au projet dont un lien reçoit le focus.
        const reveal = (event: FocusEvent) => {
          const panel = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-panel]") : null;
          const trigger = slide.scrollTrigger;
          if (!panel || !trigger || !(event.target as Element).matches(":focus-visible")) return;
          window.scrollTo({ top: trigger.start + Math.min(panel.offsetLeft, distance()), behavior: "instant" });
        };
        section.addEventListener("focusin", reveal);
        return () => section.removeEventListener("focusin", reveal);
      });

      // Mobile ou fenêtre basse : les projets restent empilés.
      mm.add(MEDIA.stacked, () => {
        panels.forEach((panel) => {
          gsap.fromTo(
            panel.querySelector("[data-media]"),
            { clipPath: "inset(40% 12% 0% 12%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: panel, start: "top 100%", end: "top 30%", scrub: true } },
          );
          gsap.fromTo(
            panel.querySelector("[data-shot]"),
            { yPercent: 24, rotate: 4 },
            { yPercent: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: panel, start: "top 100%", end: "bottom 60%", scrub: true } },
          );
          const texts = panel.querySelectorAll("[data-line], [data-text]");
          gsap.from(texts, { y: 38, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: texts[0], start: "top 90%" } });
        });
      });

      mm.add(MEDIA.motion, () => {
        gsap.from("[data-intro-panel] [data-line]", {
          yPercent: 115,
          rotate: 5,
          transformOrigin: "0 100%",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: section, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="projets" className="relative z-10 overflow-clip bg-stage">
      <div
        ref={track}
        className="gutter flex flex-col gap-[clamp(72px,8vw,128px)] py-[clamp(80px,9vw,140px)] horizontal:w-max horizontal:flex-row horizontal:gap-0 horizontal:p-0"
      >
        <div data-intro-panel className="flex flex-col justify-center gap-5 horizontal:h-svh horizontal:w-[46vw] horizontal:flex-none horizontal:pr-[4vw] horizontal:pl-[5vw]">
          <h2 className="font-display text-[clamp(52px,8.4vw,150px)] leading-[.95] font-bold tracking-[-.05em]">
            <MaskLine>{text.title}</MaskLine>
          </h2>
          <p className="max-w-[24em] text-[19px] leading-[1.6] text-mist horizontal:text-[calc(var(--u)*1.35)]">{text.intro}</p>
        </div>
        {projects
          .filter((project) => project.published)
          .map((project) => (
            <ProjectPanel key={project.id} project={project} text={text.items[project.id]} labels={text} />
          ))}
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1">
        <div data-progress className="size-full origin-left bg-linear-to-r from-violet to-electric" />
      </div>
    </section>
  );
}
