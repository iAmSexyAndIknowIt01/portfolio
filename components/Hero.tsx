import { Fragment } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import GitHubButton from "./GitHubButton";

export default function Hero() {
  const t = useTranslations("Hero");
  const nameParts = t("name").split("・");

  return (
    <section className="grid items-center gap-6 py-8 sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10 sm:py-10 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-14 md:py-24">
      <div>
        <p className="mb-3 flex md:mb-5 items-center gap-2 text-sm font-medium text-muted">
          <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
          {t("available")}
        </p>
        <h1 className="text-[clamp(1.75rem,8.5vw,3.5rem)] font-bold leading-[1.1] tracking-tight [word-break:keep-all]">
          {nameParts.map((part, i) => (
            <Fragment key={part}>
              {i > 0 && (
                <>
                  ・<wbr />
                </>
              )}
              {part}
            </Fragment>
          ))}
        </h1>
        <p className="mt-3 text-xl md:mt-4 font-medium text-accent sm:text-2xl">
          {t("role")}
        </p>
        {/* CVButton is hidden until the new English and Japanese CVs are ready */}
        <p className="mt-4 max-w-xl md:text-lg leading-relaxed text-muted">
          {t("description")}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 *:flex-1 *:justify-center sm:*:flex-none md:mt-8">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg bg-accent px-4 sm:px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            {t("contact")}
          </a>
          <GitHubButton />
        </div>
      </div>

      <Image
        src="/images/avatar.png"
        alt={t("photoAlt")}
        width={400}
        height={400}
        sizes="(min-width: 768px) 320px, (min-width: 640px) 208px, 112px"
        loading="eager"
        className="order-first w-28 rounded-2xl sm:order-0 sm:w-full"
      />
    </section>
  );
}
