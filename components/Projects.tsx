"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

const projects = [
  {
    key: "exstaffing",
    image: "/en/project1.png",
  },
  {
    key: "tikaa",
    image: "/en/project2.png",
  },
];

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section className="py-28 bg-card/60 rounded-[3rem]">
      <h2 className="text-3xl font-bold text-center mb-16">
        {t("title")}
      </h2>

      <div className="grid gap-10 md:grid-cols-2 px-6">
        {projects.map((p) => (
          <div
            key={p.key}
            className="relative overflow-hidden rounded-3xl border bg-background group"
          >
            {/* Image */}
            <Image
              src={p.image}
              alt={t(`${p.key}.title`)}
              width={1536}
              height={1024}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="p-6">
              <h3 className="font-semibold text-lg">
                {t(`${p.key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(`${p.key}.description`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
