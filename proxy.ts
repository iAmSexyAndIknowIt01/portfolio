import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { defaultLocale, locales } from "./i18n/locales";

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  // "/" always opens in Japanese, whatever the browser language is.
  localeDetection: false
});

export function proxy(request: NextRequest) {
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"]
};
