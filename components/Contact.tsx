import { useTranslations } from "next-intl";
import { email, githubUrl } from "@/data";
import { primaryButton } from "./buttonStyles";
import CopyEmailButton from "./CopyEmailButton";
import GrowPanel from "./motion/GrowPanel";
import Reveal from "./motion/Reveal";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="px-3 pb-8 sm:px-6"
      >
        {/* The panel is dark in both themes */}
        <GrowPanel className="dark mx-auto max-w-7xl rounded-[2rem] bg-tile px-5 py-20 text-center text-foreground md:rounded-[3rem] md:py-36">
          <Reveal effect="blur">
            <h2
              id="contact-title"
              className="text-4xl font-semibold tracking-tight md:text-7xl"
            >
              {t("title")}
            </h2>
            <p className="mt-5 text-lg text-muted md:text-xl">
              {t("description")}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 text-xl font-medium break-all sm:text-3xl">
              {email}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${email}`} className={primaryButton}>
                {t("email")}
              </a>
              <CopyEmailButton />
            </div>
          </Reveal>
        </GrowPanel>
      </section>

      {/* TODO: add the LinkedIn link once the real profile URL is known */}
      {/* Extra right padding keeps the back-to-top button off the link */}
      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 py-6 pr-20 pl-5 text-sm text-muted sm:pr-24 sm:pl-8 xl:pr-8">
        <p>© {new Date().getFullYear()} Telmen Burgedbaatar</p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
        >
          GitHub
        </a>
      </footer>
    </>
  );
}
