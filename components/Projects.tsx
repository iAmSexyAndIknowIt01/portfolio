import Image from "next/image";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import TiltCard from "./motion/TiltCard";
import Section from "./Section";

const projects = ["exstaffing", "tikaa"] as const;

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <Section id="projects" title={t("title")} surface>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((key, i) => (
          <Reveal key={key} effect="scale" delay={i * 0.12}>
            <TiltCard className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-tile">
              <div className="grow p-7 text-center sm:p-10">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  {t(`${key}.description`)}
                </p>
              </div>
              {/* The heading names the project, so the logo is decorative */}
              <Image
                src={`/images/projects/${key}.png`}
                alt=""
                width={860}
                height={320}
                sizes="(min-width: 768px) 480px, 100vw"
                className="w-full"
              />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
