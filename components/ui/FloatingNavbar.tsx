"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type NavItem = {
  name: string;
  link: string;
};

export function FloatingNav({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-6 left-1/2 z-100
        h-16
        w-[90%] max-w-5xl
        -translate-x-1/2
        rounded-full border
        bg-background/80 backdrop-blur
        shadow-lg
      "
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-ml-2 p-2 sm:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Navigation links */}
        <div className="hidden sm:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.link}
              className="text-sm font-medium transition hover:text-accent"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="
            absolute inset-x-0 top-full mt-2 sm:hidden
            flex flex-col rounded-3xl border bg-background p-3 shadow-lg
          "
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.link}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium transition hover:text-accent"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
