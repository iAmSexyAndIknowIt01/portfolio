import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import Section from "./Section";
import SkillGroup from "./SkillGroup";

const tile = "h-full rounded-[1.75rem] bg-tile p-6 sm:p-10";

export default function Skills() {
  const t = useTranslations("Skills");

  return (
    <Section id="skills" title={t("title")} intro={t("level")} surface>
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="md:col-span-2">
          <div className={tile}>
            <SkillGroup title={t("tech")} skills={t.raw("techSkills")} wide />
          </div>
        </Reveal>

        <Reveal className="md:row-span-2">
          <div className={tile}>
            <SkillGroup
              title={t("languages")}
              skills={t.raw("languageSkills")}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={tile}>
            <SkillGroup
              title={t("certification")}
              skills={t.raw("certifications")}
            />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className={tile}>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {t("stackTitle")}
            </h3>
            <p className="mt-2 text-sm text-muted">{t("stackDescription")}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t("stack")
                .split(", ")
                .map((name, i) => (
                  <Reveal key={name} effect="pop" delay={0.2 + i * 0.07}>
                    <span className="block rounded-full border px-3.5 py-1.5 text-sm">
                      {name}
                    </span>
                  </Reveal>
                ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2">
          <div className={tile}>
            <SkillGroup title={t("soft")} skills={t.raw("softSkills")} wide />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
