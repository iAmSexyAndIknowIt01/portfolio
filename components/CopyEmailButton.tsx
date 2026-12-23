"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { email } from "@/data";

export default function CopyEmailButton() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = status === "copied" ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg border px-4 sm:px-6 text-sm font-semibold transition-colors hover:border-foreground"
      >
        <Icon size={18} aria-hidden />
        {t("copy")}
      </button>
      <p role="status" className="min-h-5 basis-full text-sm text-muted">
        {status !== "idle" && t(status)}
      </p>
    </>
  );
}
