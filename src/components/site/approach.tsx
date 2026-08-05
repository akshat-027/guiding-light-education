import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { title: "Understand the concept", text: "Each topic starts with clarity — the why before the how." },
  { title: "Guided practice", text: "Worked examples followed by practice at the child's own pace." },
  { title: "Regular revision", text: "Earlier chapters are revisited so learning actually stays." },
  { title: "Weekly assessments", text: "Short, low-pressure tests that reveal the real gaps." },
  { title: "Confidence building", text: "Encouragement and correction, never comparison." },
  { title: "Consistent performance", text: "Steady improvement that shows up in school results." },
];

export function Approach() {
  return (
    <section id="approach" className="bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Teaching Approach"
          title="A simple method, followed"
          highlight="every single week"
        />

        <ol className="relative mx-auto mt-14 max-w-3xl">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-[linear-gradient(to_bottom,var(--coral),var(--sky))] sm:left-6"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pb-8 pl-14 last:pb-0 sm:pl-18">
              <Reveal direction="right" delay={i * 0.07}>
                <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-border bg-card font-display text-sm font-bold text-primary shadow-[var(--shadow-soft)] sm:size-12">
                  {i + 1}
                </span>
                <div className="card-premium p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold sm:text-lg">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}