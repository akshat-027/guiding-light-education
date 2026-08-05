import { BookOpen, GraduationCap, Layers } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const groups = [
  {
    icon: BookOpen,
    title: "Foundation Years",
    range: "Nursery · LKG · UKG",
    items: ["Nursery", "LKG", "UKG"],
    text: "Playful, patient learning that builds reading, writing and number sense.",
  },
  {
    icon: Layers,
    title: "Primary Years",
    range: "Class 1 – Class 5",
    items: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"],
    text: "Strong basics in every subject, with steady handwriting and study habits.",
  },
  {
    icon: GraduationCap,
    title: "Middle & Board Years",
    range: "Class 6 – Class 10",
    items: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
    text: "Concept depth, regular tests and focused preparation for board exams.",
  },
];

export function Classes() {
  return (
    <section id="classes" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob top-24 left-[-6rem] size-80 bg-[var(--peach)] opacity-50" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Classes"
          title="From first alphabets to"
          highlight="board exams"
          description="All subjects. All boards. One experienced teacher who knows your child's journey from start to finish."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1}>
              <article className="card-premium h-full p-7">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[image:var(--gradient-warm)]">
                    <g.icon className="size-5.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-bold">{g.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{g.range}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-accent"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-5 text-center text-sm text-muted-foreground shadow-[var(--shadow-soft)]">
            <strong className="text-foreground">All subjects</strong> and{" "}
            <strong className="text-foreground">all boards</strong> are covered, including CBSE,
            ICSE and State boards.
          </p>
        </Reveal>
      </div>
    </section>
  );
}