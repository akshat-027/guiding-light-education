const phrases = [
  "Nursery to Class 10",
  "All Subjects",
  "Small Batches",
  "Concept-first Teaching",
  "22 Years of Experience",
  "Personal Attention",
  "Regular Assessments",
  "Parent Updates",
];

export function Marquee() {
  return (
    <section
      aria-label="What Education Point offers"
      className="relative overflow-hidden border-y border-border bg-[image:var(--gradient-warm)] py-4"
    >
      <div className="marquee-mask flex">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="marquee-track flex shrink-0 items-center gap-10 pr-10"
          >
            {phrases.map((p) => (
              <li
                key={p}
                className="flex shrink-0 items-center gap-10 font-display text-sm font-bold tracking-wide whitespace-nowrap text-foreground/80 sm:text-base"
              >
                {p}
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}