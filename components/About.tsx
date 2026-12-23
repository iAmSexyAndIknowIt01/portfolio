import { useTranslations } from "next-intl";
import Section from "./Section";

const points = [
  "ideas",
  "bridge",
  "tech",
  "collaboration",
  "timezone",
  "passion",
] as const;

export default function About() {
  const t = useTranslations("Approach");

  return (
    <Section id="about" title={t("title")}>
      <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">{t("description")}</p>
      <dl className="mt-8 grid gap-x-10 gap-y-6 sm:mt-10 sm:gap-y-8 sm:grid-cols-2">
        {points.map((key) => (
          <div key={key}>
            <dt className="font-semibold">{t(`${key}.title`)}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">
              {t(`${key}.description`)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
