"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Timeline whose line is drawn as the reader scrolls past it. */
export default function ScrollLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative pl-7 sm:pl-10">
      <span aria-hidden className="absolute inset-y-0 left-1.5 w-0.5 rounded-full bg-border" />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute inset-y-0 left-1.5 w-0.5 origin-top rounded-full bg-accent"
      />
      {children}
    </div>
  );
}
