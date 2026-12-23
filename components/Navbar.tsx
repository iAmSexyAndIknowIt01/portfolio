"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { sections } from "@/data";
import { useDismiss } from "@/lib/useDismiss";
import LanguageMenu from "./LanguageMenu";
import { appleEase } from "./motion/Reveal";
import ThemeToggle from "./ThemeToggle";

/** Id of the section currently crossing the upper part of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id);
          else setActive((id) => (id === target.id ? null : id));
        }
      },
      { rootMargin: "-30% 0px -69% 0px" }
    );
    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const t = useTranslations("Nav");
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(headerRef, open, close);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  const links = (className: string, underline = false) =>
    sections.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "location" : undefined}
        className={`relative ${className} transition-colors ${
          active === id
            ? "text-foreground"
            : "text-muted hover:text-foreground"
        }`}
      >
        {t(id)}
        {underline && active === id && (
          <motion.span
            layoutId="active-section"
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent"
          />
        )}
      </a>
    ));

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
    >
      <nav
        aria-label={t("label")}
        className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8"
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={t(open ? "closeMenu" : "openMenu")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-ml-3 flex h-11 w-11 items-center justify-center md:hidden"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>

        <div className="-ml-3 hidden md:flex">
          {links("flex h-11 items-center px-3 text-sm", true)}
        </div>

        <div className="-mr-3 flex items-center">
          <LanguageMenu />
          <ThemeToggle />
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: appleEase }}
              className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-3.5rem)] flex-col overflow-y-auto border-b bg-background px-5 py-4 shadow-lg sm:px-8 md:hidden"
            >
              {links("flex min-h-12 items-center text-xl font-semibold")}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
      />
    </header>
  );
}
