import { useTranslations } from "next-intl";
import Section from "./Section";

type Skill = {
  name: string;
  level?: number; // 1 - 5
  description?: string;
};

function SkillLevel({ level }: { level: number }) {
  return (
    <span
      role="img"
      aria-label={`${level} / 5`}
      className="flex shrink-0 gap-1"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 w-4 rounded-full ${i < level ? "bg-accent" : "bg-border"}`}
        />
      ))}
    </span>
  );
}

function SkillGroup({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {skills.map((skill) => (
          <li key={skill.name}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-medium">{skill.name}</p>
              {skill.level && <SkillLevel level={skill.level} />}
            </div>
            {skill.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {skill.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const t = useTranslations("Skills");

  return (
    <Section id="skills" title={t("title")} intro={t("level")}>
      <div className="space-y-14">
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
