"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/** Panel that grows to full size as it scrolls into view. */
export default function GrowPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.45"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  return (
    <div ref={ref}>
      <motion.div style={reduced ? undefined : { scale }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}
