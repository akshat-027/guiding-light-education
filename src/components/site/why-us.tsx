import {
  Brain,
  ClipboardCheck,
  HeartHandshake,
  Lightbulb,
  MessagesSquare,
  PhoneCall,
  Smile,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const features = [
  { icon: Target, title: "Individual Attention", text: "Every student is understood personally before being taught." },
  { icon: Users, title: "Small Batch Learning", text: "Limited seats per batch so no question goes unanswered." },
  { icon: Brain, title: "Strong Foundation", text: "Fundamentals are built carefully, class after class." },
  { icon: ClipboardCheck, title: "Regular Assessments", text: "Frequent tests that show exactly where to improve." },
  { icon: MessagesSquare, title: "Doubt Solving Sessions", text: "Dedicated time to clear doubts without hesitation." },
  { icon: Lightbulb, title: "Concept Based Learning", text: "Understanding first, practice next, memorising last." },
  { icon: Smile, title: "Friendly Environment", text: "A calm space where children feel safe to try and fail." },
  { icon: Sparkles, title: "Personalised Guidance", text: "Study plans shaped around each child's pace." },
  { icon: PhoneCall, title: "Parent Communication", text: "Regular, honest updates on progress and effort." },
  { icon: HeartHandshake, title: "Confidence Building", text: "Encouragement that turns hesitation into self-belief." },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Everything a parent looks for in"
          highlight="one place"
          description="Thoughtful teaching habits built over two decades — the small things that quietly make a big difference to a child's results."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 5) * 0.06}>
              <article className="card-premium group h-full p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary transition-colors duration-300 group-hover:bg-[image:var(--gradient-brand)] group-hover:text-primary-foreground">
                  <f.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-base font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}