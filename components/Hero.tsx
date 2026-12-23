import { Fragment } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { primaryButton } from "./buttonStyles";
import GitHubButton from "./GitHubButton";
import HeroScroll from "./motion/HeroScroll";
import Reveal from "./motion/Reveal";

export default function Hero() {
  const t = useTranslations("Hero");
  const nameParts = t("name").split("・");

  return (
    <section className="overflow-hidden px-5 pt-10 pb-16 sm:px-8 md:pt-20 md:pb-28">
      <HeroScroll
        photo={
          <Reveal effect="scale" delay={0.3} className="mt-12 md:mt-16">
            <Image
              src="/images/avatar.png"
              alt={t("photoAlt")}
              width={400}
              height={400}
              sizes="(min-width: 768px) 384px, 280px"
              loading="eager"
              className="w-70 rounded-[2.5rem] md:w-96"
            />
          </Reveal>
        }
      >
        <div className="text-center">
          <Reveal effect="blur">
            <p className="mb-4 flex items-center justify-center gap-2 text-sm font-medium text-muted">
              <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
              {t("available")}
            </p>
            <h1 className="text-[clamp(1.75rem,9vw,5rem)] font-semibold leading-[1.08] tracking-tight [word-break:keep-all]">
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
          </Reveal>
          <Reveal effect="blur" delay={0.12}>
            <p className="mt-4 text-xl font-semibold text-accent sm:text-3xl">
              {t("role")}
            </p>
            {/* CVButton is hidden until the new CVs are ready */}
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              {t("description")}
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#contact" className={primaryButton}>
              {t("contact")}
            </a>
            <GitHubButton />
          </Reveal>
        </div>
      </HeroScroll>
    </section>
  );
}
