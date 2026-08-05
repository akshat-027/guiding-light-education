import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./reveal";
import { site } from "@/lib/site";

const points = [
  "Concept-first teaching that builds real understanding",
  "Patient, encouraging guidance for every learner",
  "A calm, friendly and disciplined study environment",
  "Steady progress tracked and shared with parents",
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob top-10 right-[-5rem] size-80 bg-[var(--sky)] opacity-60" />
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="left">
          <div className="relative">
            <div className="rounded-[2rem] border border-border bg-[image:var(--gradient-warm)] p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <p className="font-display text-5xl font-bold sm:text-6xl">{site.years}</p>
              <p className="mt-2 font-display text-lg font-semibold">Years of teaching</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/80">
                Two decades of guiding children through their most formative school years — from
                first letters in Nursery to board preparation in Class 10.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  ["Nursery – Class 10", "Every stage covered"],
                  ["All Subjects", "One trusted teacher"],
                ].map(([t, s]) => (
                  <div key={t} className="rounded-2xl bg-card/80 p-4 backdrop-blur">
                    <p className="font-display text-sm font-bold">{t}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal direction="right">
            <span className="eyebrow">About the Teacher</span>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <h2 className="mt-5 text-3xl font-bold text-balance sm:text-4xl">
              Meet <span className="text-gradient-brand">Mukta</span>, the teacher behind{" "}
              {site.name}
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.14}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              For {site.years} years, Mukta has taught children with the same belief she started
              with: every child learns differently, and every child can do well when the basics are
              clear. At {site.name}, lessons begin with understanding the concept — never with rote
              memorisation.
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.2}>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Classes stay small and unhurried, so questions are welcome and no student is left
              behind. Progress is honest and gradual, and parents are kept informed at every step —
              because a confident child and an informed parent make the strongest team.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p} direction="up" delay={0.24 + i * 0.06}>
                <li className="flex min-w-0 items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm shadow-[var(--shadow-soft)]">
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-muted-foreground">{p}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}