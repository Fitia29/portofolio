"use client";

import { Award, Languages } from "lucide-react";
import { useRef } from "react";
import { MaskLine } from "@/components/ui/SplitText";
import { ThreadMarker } from "@/components/ui/Thread";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";

const DATE = "font-mono text-sm leading-[1.6] text-violet-light fit:text-[clamp(12px,calc(var(--u)*.95),20px)]";
const ITEM = "font-display text-xl leading-[1.2] font-semibold tracking-[-.02em] fit:text-[calc(var(--u)*1.6)]";
const GROUP = "mb-5 flex items-center gap-3 font-display text-2xl font-semibold fit:mb-[calc(var(--u)*1.4)] fit:text-[calc(var(--u)*1.9)]";

export function Education({ text }: { text: Dictionary["education"] }) {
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
          ease: "expo.out",
          scrollTrigger: { trigger: "h2", start: "top 86%" },
        });
        // Chaque étape s'allume quand le fil l'atteint.
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap
            .timeline({ scrollTrigger: { trigger: step, start: "top 88%", toggleActions: "play none none reverse" } })
            .from(step.querySelector("[data-dot]"), { scale: 0, duration: 0.7, ease: "back.out(3)" })
            .from(step.querySelectorAll("[data-detail]"), { x: 60, opacity: 0, duration: 0.8, stagger: 0.07, ease: "expo.out" }, 0);
        });
        gsap.utils.toArray<HTMLElement>("[data-group]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-entry]"), { y: 44, opacity: 0, duration: 0.9, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: group, start: "top 88%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="formation"
      className="gutter relative overflow-x-clip pt-[clamp(96px,12vw,200px)] pb-[clamp(72px,8vw,130px)] fit:h-svh fit:pt-21 fit:pb-[calc(var(--u)*2.4)]"
    >
      <div className="grid gap-14 desk:grid-cols-2 desk:gap-[8vw] fit:h-full fit:content-center">
        <h2 className="font-display text-[clamp(44px,5.4vw,96px)] leading-[.95] font-bold tracking-[-.05em] pl-10 desk:col-span-2 fit:pl-[calc(var(--u)*2.8+8px)] fit:text-[calc(var(--u)*5.4)] desk:-mb-[4vw]">
          <MaskLine>{text.title}</MaskLine>
        </h2>

        <div className="relative ml-2">
          <ThreadMarker className="top-2.5 left-0 w-0" />
          <ThreadMarker className="bottom-7.5 left-0 w-0" />
          <ol className="flex flex-col gap-10 fit:gap-[calc(var(--u)*2.3)]">
            {text.degrees.map((degree) => (
              <li key={degree.title} data-step className="relative pl-8 fit:pl-[calc(var(--u)*2.8)]">
                <span data-dot aria-hidden="true" className="absolute top-[3px] -left-2 size-4 rounded-full bg-electric ring-6 ring-night" />
                <p data-detail className={DATE}>
                  {degree.date}
                </p>
                <h3 data-detail className={`mt-0.5 ${ITEM}`}>
                  {degree.title}
                </h3>
                <p data-detail className="copy mt-0.5 text-fog">
                  {degree.place}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-12 max-desk:pl-10 fit:gap-[calc(var(--u)*3.2)]">
          <div data-group>
            <h3 data-entry className={GROUP}>
              <Languages aria-hidden="true" className="size-[1.1em] text-electric" />
              {text.languages.title}
            </h3>
            <ul className="space-y-4 fit:space-y-[calc(var(--u)*1)]">
              {text.languages.items.map((item) => (
                <li key={item.name} data-entry className="grid grid-cols-[3.2em_1fr] items-baseline gap-x-4">
                  <span className="font-display text-2xl font-bold text-violet-light fit:text-[calc(var(--u)*2)]">{item.level}</span>
                  <span>
                    <span className={ITEM}>{item.name}</span>
                    <span className="copy block text-fog">{item.language}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div data-group>
            <h3 data-entry className={GROUP}>
              <Award aria-hidden="true" className="size-[1.1em] text-electric" />
              {text.certifications.title}
            </h3>
            <ul className="space-y-4 fit:space-y-[calc(var(--u)*1)]">
              {text.certifications.items.map((item) => (
                <li key={item.title} data-entry>
                  <span className={`block ${ITEM}`}>{item.title}</span>
                  <span className="copy block text-fog">
                    {item.date}, {item.place}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
