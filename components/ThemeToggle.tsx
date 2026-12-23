"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/useMounted";

export default function ThemeToggle() {
  const t = useTranslations("Nav");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  // Keeps the space so the header does not shift once the theme is known.
  if (!mounted) return <span className="h-11 w-11" />;

  const dark = resolvedTheme === "dark";
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={t(dark ? "toLight" : "toDark")}
      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:text-foreground"
    >
      <Icon size={20} aria-hidden />
    </button>
  );
}
