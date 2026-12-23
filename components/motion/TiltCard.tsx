"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";

const spring = { stiffness: 200, damping: 20 };

/** Leans towards the mouse. Touch input is ignored. */
export default function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -6);
        rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 6);
      }}
      onPointerLeave={reset}
      className={className}
    >
      {children}
    </motion.article>
  );
}
