import { useTranslations } from "next-intl";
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
      <ol className="space-y-10 border-l pl-6 sm:pl-8">
        {jobs.map((job) => (
          <li key={job.key} className="relative">
            <span
              aria-hidden
              className={`absolute top-2 -left-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 sm:-left-8 ${
                job.end ? "bg-background" : "border-accent bg-accent"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <p className="text-sm tabular-nums text-muted">
                {job.start} – {job.end ?? t("present")}
              </p>
            </div>
            <p className="mt-2 leading-relaxed text-muted">{t(job.key)}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border bg-card px-2.5 py-1 text-[0.8125rem]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
