"use client";

import Lenis from "lenis";
import { gsap, MEDIA, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Défilement adouci par Lenis, synchronisé avec GSAP. */
export function SmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MEDIA.motion, () => {
      const lenis = new Lenis({ anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    // Les polices modifient les hauteurs : on recalcule une fois qu'elles sont prêtes.
    let alive = true;
    void document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    return () => {
      alive = false;
    };
  });
  return null;
}
