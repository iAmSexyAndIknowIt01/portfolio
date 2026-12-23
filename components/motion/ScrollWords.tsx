"use client";

import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLocale } from "next-intl";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span data-reveal style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/** Lights the sentence up piece by piece as it moves up the screen. */
export default function ScrollWords({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const locale = useLocale();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  // Japanese has no spaces, so it lights up by character.
  const parts = locale === "ja" ? Array.from(text) : text.split(/(?<=\s)/);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {reduced
          ? text
          : parts.map((part, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / parts.length, (i + 1) / parts.length]}
              >
                {part}
              </Word>
            ))}
      </span>
    </p>
  );
}
