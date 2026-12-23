"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales } from "@/i18n/locales";
import { useDismiss } from "@/lib/useDismiss";
import { appleEase } from "./motion/Reveal";

export default function LanguageMenu() {
  const t = useTranslations("Nav");
  const current = useLocale() as (typeof locales)[number];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback((reason: "escape" | "outside") => {
    setOpen(false);
    if (reason === "escape") buttonRef.current?.focus();
  }, []);
  useDismiss(rootRef, open, dismiss);

  const hrefFor = (locale: string) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        // Close when keyboard focus moves on to something else.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`${t("language")}: ${localeNames[current]}`}
        aria-expanded={open}
        aria-controls="language-menu"
        className="flex h-11 items-center gap-1.5 px-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <Globe size={17} aria-hidden />
        {localeNames[current]}
        <ChevronDown
          size={14}
          aria-hidden
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="language-menu"
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.25, ease: appleEase }}
            className="absolute right-0 top-full mt-1 w-44 origin-top-right rounded-2xl border bg-background p-1.5 shadow-xl"
          >
            {locales.map((locale) => (
              <li key={locale}>
                <Link
                  href={hrefFor(locale)}
                  scroll={false}
                  lang={locale}
                  hrefLang={locale}
                  aria-current={locale === current ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm transition-colors hover:bg-surface"
                >
                  {localeNames[locale]}
                  {locale === current && (
                    <Check size={16} aria-hidden className="text-accent" />
                  )}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
