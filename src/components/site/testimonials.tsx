import { Quote, Star } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const testimonials = [
  { quote: "My child has shown remarkable improvement. The teaching approach is patient and easy to understand.", name: "Parent, Class 5", initials: "RS" },
  { quote: "The concepts are explained so clearly that my son stopped memorising and started understanding.", name: "Parent, Class 8", initials: "AK" },
  { quote: "Regular tests and honest feedback helped us know exactly where our daughter needed help.", name: "Parent, Class 10", initials: "PM" },
  { quote: "My daughter used to hesitate asking questions. Now she speaks up confidently in school too.", name: "Parent, Class 3", initials: "SG" },
  { quote: "Small batches make a real difference. Every child actually gets attention here.", name: "Parent, Class 7", initials: "NV" },
  { quote: "We are always informed about progress. As parents, that reassurance means a lot.", name: "Parent, UKG", initials: "DT" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob right-[-4rem] bottom-10 size-80 bg-[var(--sky)] opacity-60" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What parents say about"
          highlight="Education Point"
          description="Sample feedback shown as placeholders — these can be replaced with real parent reviews at any time."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.quote} delay={(i % 3) * 0.08}>
              <figure className="card-premium relative h-full p-7">
                <Quote
                  className="absolute top-6 right-6 size-8 text-[var(--peach)]"
                  aria-hidden="true"
                />
                <div className="flex gap-1" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="size-4 fill-[var(--coral)] text-[var(--coral)]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-warm)] font-display text-xs font-bold">
                    {t.initials}
                  </span>
                  <span className="min-w-0 truncate text-sm font-semibold">{t.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}