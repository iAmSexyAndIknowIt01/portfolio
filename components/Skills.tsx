import { useTranslations } from "next-intl";
import Section from "./Section";
import SkillGroup from "./SkillGroup";

export default function Skills() {
  const t = useTranslations("Skills");

  return (
    <Section id="skills" title={t("title")} intro={t("level")}>
      <div className="space-y-10 sm:space-y-14">
        <div>
          <SkillGroup title={t("tech")} skills={t.raw("techSkills")} />
          <div className="mt-8 rounded-xl border bg-card p-5">
            <p className="text-sm text-muted">
              <span className="font-medium text-foreground">
                {t("stackTitle")}
              </span>{" "}
              {t("stackDescription")}
            </p>
            <p className="mt-2">{t("stack")}</p>
          </div>
        </div>
        <SkillGroup title={t("languages")} skills={t.raw("languageSkills")} />
        <SkillGroup
          title={t("certification")}
          skills={t.raw("certifications")}
        />
        <SkillGroup title={t("soft")} skills={t.raw("softSkills")} />
      </div>
    </Section>
  );
}
