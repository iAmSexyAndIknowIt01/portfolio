type Props = {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
};

/** Shared section frame: heading on the left, content on the right. */
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-8 border-t py-16 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12 md:py-24"
    >
      <div className="md:sticky md:top-24 md:self-start">
        <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        {intro && (
          <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>
        )}
      </div>
      <div>{children}</div>
    </section>
  );
}
