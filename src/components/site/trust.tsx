import { Award, BookMarked, HeartHandshake, Sparkles, School } from "lucide-react";
import { Counter } from "./counter";
import { Reveal } from "./reveal";
import { site } from "@/lib/site";

const items = [
  { icon: Award, value: <><Counter to={site.years} suffix="+" /></>, label: "Years Experience" },
  { icon: School, value: "Nursery–10", label: "Classes Taught" },
  { icon: Sparkles, value: "Concept-first", label: "Understanding before marks" },
  { icon: BookMarked, value: "All Subjects", label: "Complete Coverage" },
  { icon: HeartHandshake, value: "Personal", label: "One-to-one Attention" },
];

export function Trust() {
  return (
    <section aria-label="Why parents trust Education Point" className="relative py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.07} direction="scale">
              <div className="card-premium h-full p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-[image:var(--gradient-warm)] text-foreground">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-xl font-bold">{item.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}