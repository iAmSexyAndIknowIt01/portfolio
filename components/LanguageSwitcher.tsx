"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/i18n/locales";

export default function LanguageSwitcher() {
  const t = useTranslations("Nav");
  const router = useRouter();
  const pathname = usePathname();
  const current = useLocale();

  const switchLocale = (locale: string) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    router.push(segments.join("/"), { scroll: false });
  };

  return (
    <div role="group" aria-label={t("language")} className="flex">
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-pressed={locale === current}
          onClick={() => switchLocale(locale)}
          className={`h-11 min-w-11 px-2 text-sm transition-colors ${
            locale === current
              ? "font-semibold text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          {locale === "ja" ? "日本語" : "EN"}
        </button>
      ))}
    </div>
  );
}
