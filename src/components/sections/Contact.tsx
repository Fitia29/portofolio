"use client";

import { Download, MessageCircle } from "lucide-react";
import { Fragment, useRef } from "react";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { WordLetters } from "@/components/ui/SplitText";
import { ThreadMarker } from "@/components/ui/Thread";
import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";

export function Contact({ text }: { text: Dictionary["contact"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.from(".contact-letter", {
          yPercent: 130,
          rotate: (i: number) => ((i * 37) % 80) - 40,
          opacity: 0,
          stagger: 0.03,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "h2", start: "top 92%", end: "bottom 62%", scrub: 0.8 },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className="gutter relative overflow-x-clip py-[clamp(72px,8vw,130px)] fit:flex fit:h-[calc(100svh-84px)] fit:flex-col fit:items-start fit:pt-21 fit:pb-0 fit:justify-center">
      <ThreadMarker className="top-[clamp(40px,6vw,96px)] left-[2.4vw] fit:top-[7%] w-0" />
      <h2 className="font-display text-[clamp(44px,8.6vw,170px)] fit:text-[calc(var(--u)*8.2)] leading-[.98] font-bold tracking-[-.05em]">
        <span className="sr-only">{text.title.join(" ")}</span>
        <span aria-hidden="true">
          {text.title.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              <WordLetters text={line} className="contact-letter" />
            </Fragment>
          ))}
        </span>
      </h2>
      <p className="mt-8 mb-14 text-[19px] leading-[1.6] text-mist fit:mt-[calc(var(--u)*1.8)] fit:mb-[calc(var(--u)*3.4)] fit:text-[calc(var(--u)*1.35)]">{text.text}</p>
      <a
        href={`mailto:${site.email}`}
        className="relative inline-block pb-4.5 font-display text-[min(6.6vw,84px)] fit:text-[calc(var(--u)*5)] leading-[1.2] font-medium tracking-[-.035em] transition-colors hover:text-violet-light"
      >
        {site.email}
        <ThreadMarker end className="inset-x-0 bottom-0" />
      </a>
      <div className="mt-12 flex flex-wrap fit:mt-[calc(var(--u)*2.8)] gap-3">
        {site.cv && (
          <MagneticLink href={site.cv} download>
            <Download size={18} aria-hidden="true" />
            {text.cv}
          </MagneticLink>
        )}
        <MagneticLink href={site.whatsapp} variant="ghost" external>
          <MessageCircle size={18} aria-hidden="true" />
          {text.whatsapp}
        </MagneticLink>
        <MagneticLink href={site.linkedin} variant="ghost" external>
          LinkedIn
        </MagneticLink>
        <MagneticLink href={site.github} variant="ghost" external>
          GitHub
        </MagneticLink>
      </div>
    </section>
  );
}
