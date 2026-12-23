import { useTranslations } from "next-intl";
import { email, githubUrl } from "@/data";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="border-t py-14 md:py-28"
      >
        <h2
          id="contact-title"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-lg text-muted">{t("description")}</p>
        <p className="mt-8 text-xl font-medium break-all sm:text-2xl">
          {email}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 [&>:is(a,button)]:flex-1 [&>:is(a,button)]:justify-center sm:[&>:is(a,button)]:flex-none">
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg bg-accent px-4 sm:px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            {t("email")}
          </a>
          <CopyEmailButton />
        </div>
      </section>

      {/* TODO: add the LinkedIn link once the real profile URL is known */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t py-8 text-sm text-muted">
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
