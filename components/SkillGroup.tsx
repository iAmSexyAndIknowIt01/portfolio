"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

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
        <span key={i} className="h-1.5 w-4 overflow-hidden rounded-full bg-border">
          {i < level && (
            <motion.span
              data-reveal
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 + i * 0.1 }}
              className="block h-full origin-left bg-accent"
            />
          )}
        </span>
      ))}
    </span>
  );
}

type Props = {
  title: string;
  skills: Skill[];
  /** Lay the skills out in two columns on wide screens. */
  wide?: boolean;
};

/** On phones the descriptions stay folded until the reader asks for them. */
export default function SkillGroup({ title, skills, wide }: Props) {
  const t = useTranslations("Skills");
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={listId}
          className="-mr-2 flex min-h-11 shrink-0 items-center gap-1 px-2 text-sm font-medium text-accent sm:hidden"
        >
          {t(open ? "hideDetails" : "showDetails")}
          <span className="sr-only">: {title}</span>
          <ChevronDown
            size={16}
            aria-hidden
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <ul
        id={listId}
        className={`mt-2 grid gap-x-12 gap-y-4 sm:mt-5 sm:gap-y-6 ${
          wide ? "sm:grid-cols-2" : ""
        }`}
      >
        {skills.map((skill) => (
          <li key={skill.name}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-medium">{skill.name}</p>
              {skill.level && <SkillLevel level={skill.level} />}
            </div>
            {skill.description && (
              <p
                className={`mt-1.5 text-sm leading-relaxed text-muted sm:block ${
                  open ? "" : "hidden"
                }`}
              >
                {skill.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
