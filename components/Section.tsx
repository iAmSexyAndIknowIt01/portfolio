import Reveal from "./motion/Reveal";

type Props = {
  id: string;
  title: string;
  intro?: string;
  /** Grey background, used to separate neighbouring sections. */
  surface?: boolean;
  children: React.ReactNode;
};

/** Shared full-width section with a large centered heading. */
export default function Section({ id, title, intro, surface, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-16 md:py-28 ${surface ? "on-surface bg-surface" : ""}`}
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal effect="blur" className="mb-10 text-center md:mb-16">
          <h2
            id={`${id}-title`}
            className="text-4xl font-semibold tracking-tight md:text-6xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
