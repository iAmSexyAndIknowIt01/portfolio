"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { appleEase } from "./motion/Reveal";

/** Floating button that appears once the first screen is scrolled away. */
export default function BackToTop() {
  const t = useTranslations("Nav");
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) =>
    setVisible(y > window.innerHeight)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={t("toTop")}
          // Smooth or instant scrolling is decided by the CSS on <html>.
          onClick={() => window.scrollTo({ top: 0 })}
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3, ease: appleEase }}
          className="fixed right-4 bottom-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border bg-background/80 shadow-lg backdrop-blur-xl sm:right-6 sm:bottom-6"
        >
          <ArrowUp size={20} aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
