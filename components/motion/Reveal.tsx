"use client";

import { motion, type Variants } from "framer-motion";

export const appleEase = [0.16, 1, 0.3, 1] as const;

const effects = {
  up: { opacity: 0, y: 48 },
  scale: { opacity: 0, scale: 0.9 },
  blur: { opacity: 0, y: 24, filter: "blur(12px)" },
  pop: { opacity: 0, scale: 0.6 },
};

type Props = {
  children: React.ReactNode;
  effect?: keyof typeof effects;
  delay?: number;
  className?: string;
};

/** Fades content in with the chosen effect the first time it is seen. */
export default function Reveal({
  children,
  effect = "up",
  delay = 0,
  className,
}: Props) {
  const variants: Variants = {
    hidden: effects[effect],
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      ...(effect === "blur" && { filter: "blur(0px)" }),
      transition:
        effect === "pop"
          ? { type: "spring", stiffness: 260, damping: 18, delay }
          : { duration: 0.9, ease: appleEase, delay },
    },
  };

  return (
    <motion.div
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
