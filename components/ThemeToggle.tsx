"use client";

import { useTheme } from "next-themes";
import { useMounted } from "@/lib/useMounted";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return null; // ⬅️ ЭНЭ Л АСУУДЛЫГ ШИЙДНЭ

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="px-3 py-1 border rounded"
    >
      {resolvedTheme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
