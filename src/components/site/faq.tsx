import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { site } from "@/lib/site";

export const faqs = [
  {
    q: "Which classes are taught at Knowledge Point?",
    a: "Classes from Nursery, LKG and UKG right through to Class 10 are taught, with teaching adapted to each stage.",
  },
  {
    q: "Is teaching matched to my child's school syllabus?",
    a: "Yes. Lessons follow your child's own school curriculum, so classwork, homework and tests always stay in sync.",
  },
  {
    q: "Are all subjects available?",
    a: "Yes. All school subjects are taught, with extra focus on the areas where a student needs the most support.",
  },
  {
    q: "How large are the batches?",
    a: "Batches are kept small on purpose, so every student gets individual attention and enough time to clear doubts.",
  },
  {
    q: "How can I contact the teacher?",
    a: `You can call or WhatsApp ${site.phone}, email ${site.email}, or send the enquiry form on this page.`,
  },
  {
    q: "How does the admission process work?",
    a: "Get in touch to discuss your child's class and current subjects. After a short conversation about their needs, a suitable batch and timing are confirmed.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions parents"
          highlight="usually ask"
        />
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-12 space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-5 shadow-[var(--shadow-soft)] transition-colors last:border-b data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}