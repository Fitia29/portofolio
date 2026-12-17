"use client";

import { useRef } from "react";
import { ThreadMarker } from "@/components/ui/Thread";
import type { Dictionary } from "@/content/types";
import { FIT, gsap, MEDIA, useGSAP } from "@/lib/gsap";

export function About({ text }: { text: Dictionary["about"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        // Chaque mot s'éclaire au fil de la lecture.
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.16 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: {
              trigger: "[data-statement]",
              start: "top 78%",
              // Section sur un écran : tout est lu quand elle est en place.
              ...(window.matchMedia(FIT).matches ? { endTrigger: root.current, end: "top 12%" } : { end: "bottom 48%" }),
              scrub: 0.4,
            } },
        );
        gsap.utils.toArray<HTMLElement>("[data-column]").forEach((column, i) => {
          gsap.from(column, { y: 56, opacity: 0, duration: 1, delay: i * 0.12, ease: "expo.out", scrollTrigger: { trigger: column, start: "top 88%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="apropos" className="gutter fit:h-svh fit:pt-21 fit:pb-[calc(var(--u)*2.4)] relative py-[clamp(96px,12vw,200px)] max-desk:pl-7 fit:flex fit:flex-col fit:justify-center">
      <ThreadMarker className="top-[clamp(96px,12vw,200px)] left-[2.4vw] fit:top-[16%] w-0" />
      <ThreadMarker className="bottom-[clamp(96px,10vw,170px)] fit:bottom-[10%] left-[2.4vw] w-0" />
      <h2 className="mb-7 font-display text-[clamp(20px,1.7vw,26px)] fit:mb-[calc(var(--u)*1.2)] fit:text-[calc(var(--u)*1.7)] font-semibold text-violet-light">{text.title}</h2>
      <p
        data-statement
        className="max-w-[26em] font-display text-[clamp(27px,3.7vw,64px)] fit:text-[calc(var(--u)*3.2)] leading-[1.18] font-medium tracking-[-.025em]"
      >
        {text.statement.split(" ").map((word, i) => (
          <span key={i} data-word>
            {word}{" "}
          </span>
        ))}
      </p>
      <div className="copy mt-[clamp(56px,7vw,112px)] grid gap-[clamp(40px,5vw,88px)] text-mist fit:mt-[calc(var(--u)*3.6)] fit:gap-[calc(var(--u)*4)] desk:grid-cols-[1.5fr_1fr_1fr] [&_h3]:mb-3.5 [&_h3]:font-display [&_h3]:text-2xl fit:[&_h3]:mb-[.4em] fit:[&_h3]:text-[calc(var(--u)*1.6)] [&_h3]:font-semibold [&_h3]:text-paper">
        <div data-column>
          <h3>{text.approach.title}</h3>
          <div className="space-y-4">
            {text.approach.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div data-column>
          <h3>{text.strengths.title}</h3>
          <ul className="list-disc space-y-2 pl-4.5">
            {text.strengths.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div data-column>
          <h3>{text.goal.title}</h3>
          <p>{text.goal.text}</p>
        </div>
      </div>
    </section>
  );
}
