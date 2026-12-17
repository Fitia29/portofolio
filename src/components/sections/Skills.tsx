"use client";

import { useRef } from "react";
import { MaskLine } from "@/components/ui/SplitText";
import { TechList } from "@/components/ui/TechList";
import { ThreadMarker } from "@/components/ui/Thread";
import { marquee, skills } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, ScrollTrigger, useGSAP } from "@/lib/gsap";

const CATEGORIES = ["frontend", "languages", "styling", "data", "backend", "mobile", "tools", "design"] as const;
const COPIES = 3;
const MARQUEE_COLORS = ["text-paper", "text-violet-light", "text-paper", "text-electric"];

export function Skills({ text }: { text: Dictionary["skills"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        // Le bandeau avance seul, et sa vitesse suit celle du défilement.
        let stop = () => {};
        const band = root.current?.querySelector<HTMLElement>("[data-band]");
        if (band) {
          let x = 0;
          let velocity = 0;
          let width = band.scrollWidth / COPIES;
          let visible = false;
          const watcher = ScrollTrigger.create({
            trigger: band,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (visible = self.isActive),
            onRefresh: (self) => {
              visible = self.isActive;
              width = band.scrollWidth / COPIES;
            },
          });
          const tick = (_time: number, delta: number) => {
            if (!visible) return;
            velocity += (watcher.getVelocity() / 1000 - velocity) * 0.06;
            x -= (0.06 + Math.abs(velocity) * 0.5) * Math.min(delta, 50);
            if (-x > width) x += width;
            gsap.set(band, { x, skewX: gsap.utils.clamp(-9, 9, velocity * -3) });
          };
          gsap.ticker.add(tick);
          stop = () => gsap.ticker.remove(tick);
        }

        gsap.from("[data-line]", {
          yPercent: 115,
          rotate: 5,
          transformOrigin: "0 100%",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: "h2", start: "top 86%" },
        });
        // Les colonnes montent l'une après l'autre, puis leurs icônes apparaissent.
        gsap.utils.toArray<HTMLElement>("[data-columns]").forEach((block) => {
          gsap
            .timeline({ scrollTrigger: { trigger: block, start: "top 90%", toggleActions: "play none none reverse" } })
            .from(block.querySelectorAll("[data-column]"), { y: 60, opacity: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" })
            .from(block.querySelectorAll("[data-tech] svg"), { scale: 0, rotate: -90, duration: 0.6, stagger: 0.025, ease: "back.out(2.2)" }, 0.15);
        });
        return () => stop();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="competences" className="fit:h-svh fit:pt-11 fit:pb-[calc(var(--u)*2.4)] relative overflow-x-clip pb-[clamp(96px,11vw,180px)] fit:flex fit:flex-col fit:justify-between">
      <ThreadMarker className="top-[16vw] right-[2.4vw] fit:top-[30%] w-0" />
      <ThreadMarker className="right-[2.4vw] bottom-[clamp(96px,9vw,150px)] fit:bottom-[8%] w-0" />
      <div aria-hidden="true" className="mb-[clamp(56px,7vw,110px)] overflow-hidden fit:mb-0 fit:shrink-0">
        <div data-band className="flex w-max font-display text-[clamp(64px,11vw,200px)] fit:text-[calc(var(--u)*6.4)] leading-[1.15] font-bold tracking-[-.05em] whitespace-nowrap">
          {Array.from({ length: COPIES }, (_, copy) =>
            marquee.map((name, i) => (
              <span key={`${copy}-${name}`} className={`pr-[.5em] ${MARQUEE_COLORS[i % MARQUEE_COLORS.length]}`}>
                {name}
              </span>
            )),
          )}
        </div>
      </div>
      <div className="gutter">
        <h2 className="mb-[clamp(40px,5vw,80px)] font-display text-[clamp(34px,4.6vw,76px)] fit:mb-[calc(var(--u)*2)] fit:text-[calc(var(--u)*3.6)] leading-[1.05] font-semibold tracking-[-.035em]">
          <MaskLine>{text.title}</MaskLine>
        </h2>
        <div data-columns className="grid grid-cols-2 gap-x-5 gap-y-9 max-desk:pr-2 desk:grid-cols-4 desk:gap-x-[4vw] fit:gap-y-[calc(var(--u)*2)]">
          {CATEGORIES.map((category) => (
            <div key={category} data-column>
              <h3 className="mb-3.5 flex items-end border-b border-line/60 pb-2 text-[15px] leading-[1.3] text-fog max-desk:min-h-[3.2em] fit:mb-[calc(var(--u)*.8)] fit:pb-[calc(var(--u)*.45)] fit:text-[clamp(12.5px,calc(var(--u)*1.05),22px)]">
                {text.categories[category]}
              </h3>
              <TechList items={skills[category]} layout="column" className="text-[16px] leading-[1.3] fit:text-[calc(var(--u)*1.35)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
