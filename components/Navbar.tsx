"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { sections } from "@/data";
import LanguageSwitcher from "./LanguageSwitcher";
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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const links = (className: string) =>
    sections.map((id) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "location" : undefined}
        className={`${className} transition-colors ${
          active === id
            ? "font-semibold text-accent"
            : "text-muted hover:text-foreground"
        }`}
      >
        {t(id)}
      </a>
    ));

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur"
    >
      <nav
        aria-label={t("label")}
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8"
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
          {links("flex h-11 items-center px-3 text-sm")}
        </div>

        <div className="-mr-3 flex items-center">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b bg-background px-5 py-3 shadow-lg sm:px-8 md:hidden"
          >
            {links("flex min-h-11 items-center text-base")}
          </div>
        )}
      </nav>
    </header>
  );
}
