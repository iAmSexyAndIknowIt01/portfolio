"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type Props = {
  children: React.ReactNode;
  photo: React.ReactNode;
};

/** The text drifts away while the photo grows as the reader scrolls. */
export default function HeroScroll({ children, photo }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, -40]);
  const photoScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.15]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <motion.div style={reduced ? undefined : { opacity: textOpacity, y: textY }}>
        {children}
      </motion.div>
      <motion.div style={reduced ? undefined : { scale: photoScale }}>
        {photo}
      </motion.div>
    </div>
  );
}
