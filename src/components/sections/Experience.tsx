"use client";

import { useRef } from "react";
import { MaskLine } from "@/components/ui/SplitText";
import { TechList } from "@/components/ui/TechList";
import { ThreadMarker } from "@/components/ui/Thread";
import { experienceTechnologies } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";

export function Experience({ text }: { text: Dictionary["experience"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.from("h2 [data-line]", {
          yPercent: 115,
          rotate: 5,
          transformOrigin: "0 100%",
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: "h2", start: "top 86%" },
        });
        gsap.from("[data-fact]", { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: "[data-fact]", start: "top 88%" } });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: "top 86%", toggleActions: "play none none reverse" } })
            .from(step.querySelector("[data-dot]"), { scale: 0, duration: 0.7, ease: "back.out(3)" })
            .from(step.querySelectorAll("[data-detail]"), { x: 60, opacity: 0, duration: 0.8, stagger: 0.07, ease: "expo.out" }, 0);
        });
        gsap.from("[data-tech]", { scale: 0.4, opacity: 0, duration: 0.6, stagger: 0.05, ease: "back.out(2)", scrollTrigger: { trigger: "[data-techs]", start: "top 92%" } });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="experience"
      className="gutter relative overflow-x-clip pt-[clamp(72px,8vw,130px)] pb-[clamp(96px,11vw,180px)] fit:h-svh fit:pt-21 fit:pb-[calc(var(--u)*2.4)]"
    >
      {/* Sur mobile, le fil rejoint la marge avant le titre. */}
      <ThreadMarker className="top-8 left-[calc(5vw+8px)] w-0 desk:hidden" />
      <div className="grid gap-14 desk:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] desk:gap-[7vw] fit:h-full fit:items-center">
        <div className="flex flex-col items-start gap-8 max-desk:pl-10 fit:gap-[calc(var(--u)*2.8)]">
          <h2 className="font-display text-[clamp(38px,5vw,90px)] leading-[1] font-bold tracking-[-.045em] fit:text-[calc(var(--u)*5)]">
            {text.title.map((line) => (
              <MaskLine key={line}>{line} </MaskLine>
            ))}
          </h2>
          <div>
            <p data-fact className="font-mono text-sm leading-[1.6] text-violet-light fit:text-[clamp(12px,calc(var(--u)*1),20px)]">
              {text.date}
            </p>
            <h3 data-fact className="mt-1.5 font-display text-[clamp(26px,2.6vw,46px)] leading-[1.15] font-semibold tracking-[-.02em] fit:text-[calc(var(--u)*2.6)]">
              {text.job}
            </h3>
            <p data-fact className="copy mt-1.5 text-fog">
              {text.company}
            </p>
          </div>
          <div data-techs>
            <h4 className="copy mb-3 font-semibold">{text.techLabel}</h4>
            <TechList items={experienceTechnologies} className="copy" />
          </div>
        </div>

        <div className="relative ml-2">
          <ThreadMarker className="top-3 left-0 w-0" />
          <ThreadMarker className="bottom-7.5 left-0 w-0" />
          <ol className="flex flex-col gap-12 fit:gap-[calc(var(--u)*3.6)]">
            {text.missions.map((mission) => (
              <li key={mission.title} data-step className="relative pl-8 fit:pl-[calc(var(--u)*3)]">
                <span data-dot aria-hidden="true" className="absolute top-[.45em] -left-2 size-4 rounded-full bg-electric ring-6 ring-night" />
                <h3 data-detail className="font-display text-2xl leading-[1.2] font-semibold tracking-[-.02em] fit:text-[calc(var(--u)*2)]">
                  {mission.title}
                </h3>
                <p data-detail className="copy mt-2 text-mist">
                  {mission.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
