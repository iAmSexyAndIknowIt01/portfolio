import { useTranslations } from "next-intl";
import Reveal from "./motion/Reveal";
import ScrollLine from "./motion/ScrollLine";
import Section from "./Section";

// Newest first. No `end` means the role is current.
const jobs = [
  {
    key: "tikaa",
    title: "Tikaa",
    start: "2025.12",
    skills: ["Java", "Oracle", ".NET", "JSP", "SVN"],
  },
  {
    key: "mstaffing",
    title: "Mstaffing",
    start: "2025.06",
    skills: ["TypeScript", "Next.js", "Supabase", "Vercel", "Tailwind CSS", "Framer Motion", "PostgreSQL", "GitHub"],
  },
  {
    key: "exstaffing",
    title: "EXstaffing",
    start: "2023.06",
    end: "2025.12",
    skills: ["Spring Boot", "Struts", "Oracle", "ColdFusion", "Linux", "SVN", "Bitbucket", "jQuery", "Jenkins"],
  },
];

export default function Experience() {
  const t = useTranslations("Experience");

  return (
    <Section id="experience" title={t("title")}>
      <div className="mx-auto max-w-3xl">
        <ScrollLine>
          <ol className="space-y-12">
            {jobs.map((job) => (
              <li key={job.key} className="relative">
                <span
                  aria-hidden
                  className={`absolute top-2.5 -left-7 h-3.5 w-3.5 rounded-full border-2 border-accent sm:-left-10 ${
                    job.end ? "bg-background" : "bg-accent"
                  }`}
                />
                <Reveal>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {job.title}
                    </h3>
                    <p className="text-sm tabular-nums text-muted">
                      {job.start} – {job.end ?? t("present")}
                    </p>
                  </div>
                  <p className="mt-2 text-lg leading-relaxed text-muted">
                    {t(job.key)}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-tile px-3 py-1.5 text-[0.8125rem]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </ScrollLine>
      </div>
    </Section>
  );
}
