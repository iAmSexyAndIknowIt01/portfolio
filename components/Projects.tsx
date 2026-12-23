import Image from "next/image";
import { useTranslations } from "next-intl";
import Section from "./Section";

const projects = ["exstaffing", "tikaa"] as const;

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <Section id="projects" title={t("title")}>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((key) => (
          <article
            key={key}
            className="overflow-hidden rounded-2xl border bg-card"
          >
            {/* The title below names the project, so the logo is decorative */}
            <Image
              src={`/images/projects/${key}.png`}
              alt=""
              width={860}
              height={320}
              sizes="(min-width: 640px) 380px, 100vw"
              className="w-full border-b"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold">{t(`${key}.title`)}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {t(`${key}.description`)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
