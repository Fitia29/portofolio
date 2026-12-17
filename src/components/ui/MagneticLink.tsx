"use client";

import * as m from "motion/react-m";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const SPRING = { stiffness: 260, damping: 14, mass: 0.8 };

const VARIANTS = {
  primary: "bg-violet-light text-night",
  ghost: "bg-fog/10 text-paper ring-[1.5px] ring-inset ring-line",
  light: "bg-paper text-night",
} as const;

interface Props {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: "md" | "sm";
  external?: boolean;
  download?: boolean;
}

/** Lien-bouton attiré par le curseur, avec un ressort. */
export function MagneticLink({ href, children, variant = "primary", size = "md", external, download }: Props) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const follow = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.3);
    y.set((event.clientY - box.top - box.height / 2) * 0.4);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.a
      href={href}
      style={{ x, y }}
      onPointerMove={follow}
      onPointerLeave={release}
      whileHover={reduced ? undefined : { scale: 1.06 }}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", ...SPRING }}
      className={`inline-flex items-center gap-2.5 rounded-full font-semibold ${VARIANTS[variant]} ${
        size === "md" ? "min-h-14 px-7 text-base" : "min-h-11 px-5.5 text-[15px]"
      }`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
    </m.a>
  );
}
