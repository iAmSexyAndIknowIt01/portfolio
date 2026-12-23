import { Fragment } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import GitHubButton from "./GitHubButton";

export default function Hero() {
  const t = useTranslations("Hero");
  const nameParts = t("name").split("・");

  return (
    <section className="grid items-center gap-10 py-14 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-14 md:py-24">
      <div>
        <p className="mb-5 flex items-center gap-2 text-sm font-medium text-muted">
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
        <p className="mt-4 text-xl font-medium text-accent sm:text-2xl">
          {t("role")}
        </p>
        {/* CVButton is hidden until the new English and Japanese CVs are ready */}
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {t("description")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center rounded-lg bg-accent px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85"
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
        sizes="(min-width: 768px) 320px, 224px"
        loading="eager"
        className="order-first w-40 rounded-2xl sm:w-56 md:order-0 md:w-full"
      />
    </section>
  );
}
