"use client";

import { useRef } from "react";
import { gsap, MEDIA, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Hauteur de la pointe du fil dans la fenêtre : 0.84 = 84 % depuis le haut. */
const REACH = 0.84;

/**
 * « Le fil » : une ligne continue qui relie les repères `data-thread` de la page
 * et se dessine au rythme du défilement.
 */
export function Thread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);

  useGSAP(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const head = headRef.current;
    const page = svg?.parentElement;
    if (!svg || !path || !head || !page) return;

    let total = 0;
    /** Correspondance hauteur dans la page → longueur dessinée. */
    let table: { y: number; length: number }[] = [];

    const build = () => {
      const origin = svg.getBoundingClientRect();
      let d = "";
      let x0 = 0;
      let y0 = 0;
      const markers = Array.from(page.querySelectorAll<HTMLElement>("[data-thread]")).filter((marker) => marker.getClientRects().length > 0);
      markers.forEach((marker, i) => {
        const box = marker.getBoundingClientRect();
        const isEnd = marker.dataset.thread === "end";
        const x = isEnd ? x0 : box.left - origin.left;
        const bottom = box.top - origin.top;
        const y = isEnd ? bottom - 36 : bottom;
        if (i === 0) d = `M${x} ${y}`;
        else {
          const bend = (y - y0) / 2;
          d += ` C${x0} ${y0 + bend} ${x} ${y - bend} ${x} ${y}`;
        }
        if (isEnd) d += ` Q${x} ${bottom} ${x + 36} ${bottom} L${box.right - origin.left} ${bottom}`;
        x0 = x;
        y0 = y;
      });
      path.setAttribute("d", d);
      total = path.getTotalLength();
      table = [];
      // Un repère tous les 60 px suffit : les valeurs intermédiaires sont interpolées.
      for (let length = 0; length <= total; length += 60) table.push({ y: path.getPointAtLength(length).y, length });
    };

    const lengthAt = (y: number) => {
      let low = 0;
      let high = table.length - 1;
      while (low < high) {
        const middle = (low + high + 1) >> 1;
        if (table[middle].y <= y) low = middle;
        else high = middle - 1;
      }
      const from = table[low];
      const to = table[low + 1];
      if (!from) return 0;
      if (!to || y <= from.y || to.y === from.y) return from.length;
      return from.length + ((y - from.y) / (to.y - from.y)) * (to.length - from.length);
    };

    // Les recalculs rapprochés sont regroupés en un seul.
    let timer = 0;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 150);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(page);
    ScrollTrigger.addEventListener("refresh", schedule);

    const mm = gsap.matchMedia();
    mm.add(MEDIA.motion, () => {
      let current = 0;
      let drawn = -1;
      const draw = () => {
        if (total === 0) return;
        const height = window.innerHeight;
        const remaining = page.offsetHeight - height - window.scrollY;
        // Près du bas de page, la pointe accélère pour finir sous l'adresse e-mail.
        const reach = remaining < height / 2 ? REACH + (1 - remaining / (height / 2)) * 0.3 : REACH;
        let goal = lengthAt(window.scrollY + height * reach);
        if (remaining < 8) goal = total;
        else if (window.scrollY < 8) goal = 0;

        current += (goal - current) * 0.09;
        if (Math.abs(current - drawn) < 0.1) return;
        drawn = current;
        path.style.strokeDasharray = `${total} ${total}`;
        path.style.strokeDashoffset = `${total - current}`;
        const point = path.getPointAtLength(current);
        head.setAttribute("transform", `translate(${point.x} ${point.y})`);
        head.setAttribute("opacity", current > 6 ? "1" : "0");
      };
      gsap.ticker.add(draw);
      return () => {
        gsap.ticker.remove(draw);
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
        head.setAttribute("opacity", "0");
      };
    });

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      ScrollTrigger.removeEventListener("refresh", schedule);
    };
  });

  return (
    <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <defs>
        <linearGradient id="thread" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1800" spreadMethod="reflect">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <path ref={pathRef} fill="none" stroke="url(#thread)" strokeWidth="4" strokeLinecap="round" />
      <g ref={headRef} opacity="0">
        <circle r="22" fill="#38BDF8" opacity=".28" />
        <circle r="7" fill="#F8FAFC" />
      </g>
    </svg>
  );
}

/** Repère de passage du fil, à placer dans un parent positionné. */
export function ThreadMarker({ className = "", end = false }: { className?: string; end?: boolean }) {
  return <i aria-hidden="true" data-thread={end ? "end" : ""} className={`pointer-events-none absolute h-0 ${className}`} />;
}
