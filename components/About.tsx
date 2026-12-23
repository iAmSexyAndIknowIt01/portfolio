import {
  Clock,
  Code,
  Globe,
  Handshake,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import ScrollWords from "./motion/ScrollWords";
import Section from "./Section";

const points = [
  { key: "ideas", icon: Lightbulb },
  { key: "bridge", icon: Globe },
  { key: "tech", icon: Code },
  { key: "collaboration", icon: Handshake },
  { key: "timezone", icon: Clock },
  { key: "passion", icon: Sparkles },
];

export default function About() {
  const t = useTranslations("Approach");

  return (
    <Section id="about" title={t("title")}>
      <ScrollWords
        text={t("description")}
        className="mx-auto max-w-4xl text-center text-2xl leading-snug font-semibold tracking-tight md:text-5xl md:leading-tight"
      />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-24 md:grid-cols-3">
        {points.map(({ key, icon: Icon }, i) => (
          <li key={key}>
            <Reveal delay={(i % 3) * 0.1} className="h-full">
              <div className="h-full rounded-[1.75rem] bg-tile p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <Icon size={28} aria-hidden className="text-accent" />
                <h3 className="mt-5 text-lg font-semibold">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">
                  {t(`${key}.description`)}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
