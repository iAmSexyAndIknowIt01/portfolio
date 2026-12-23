export const locales = ["ja", "en", "mn"] as const;
export const defaultLocale = "ja";

export const localeNames: Record<(typeof locales)[number], string> = {
  ja: "日本語",
  en: "English",
  mn: "Монгол",
};
