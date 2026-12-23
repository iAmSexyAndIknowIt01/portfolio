"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { email } from "@/data";
import { secondaryButton } from "./buttonStyles";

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
        className={secondaryButton}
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
