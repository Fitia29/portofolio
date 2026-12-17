"use client";

import { useRef } from "react";
import { gsap, MEDIA, useGSAP } from "@/lib/gsap";

/** Anneau qui accompagne le curseur, sur ordinateur uniquement. Le curseur normal reste visible. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MEDIA.pointer, () => {
      const el = ring.current;
      if (!el) return;
      const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
      let shown = false;

      const move = (event: PointerEvent) => {
        x(event.clientX);
        y(event.clientY);
        if (!shown) {
          shown = true;
          gsap.to(el, { autoAlpha: 1, duration: 0.2 });
        }
      };
      const over = (event: PointerEvent) => {
        const active = event.target instanceof Element && event.target.closest("a, button") !== null;
        gsap.to(el, { scale: active ? 1.9 : 1, borderColor: active ? "#38BDF8" : "#A78BFA", duration: 0.3, overwrite: "auto" });
      };
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerover", over, { passive: true });
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
      };
    });
  });

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none invisible fixed top-0 left-0 z-50 -mt-4.5 -ml-4.5 size-9 rounded-full border-2 border-violet-light opacity-0"
    />
  );
}
