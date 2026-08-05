import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { site } from "@/lib/site";

const schema = z.object({
  parent: z.string().trim().min(2, "Please enter the parent's name").max(80),
  student: z.string().trim().min(2, "Please enter the student's name").max(80),
  grade: z.string().trim().min(1, "Please enter the class").max(40),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,16}$/, "Please enter a valid phone number"),
  message: z.string().trim().max(600).optional(),
});

const details = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const result = schema.safeParse(data);

    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      toast.error("Please check the highlighted fields.");
      return;
    }

    setErrors({});
    const v = result.data;
    const text = `Admission enquiry for Knowledge Point\n\nParent: ${v.parent}\nStudent: ${v.student}\nClass: ${v.grade}\nPhone: ${v.phone}${v.message ? `\nMessage: ${v.message}` : ""}`;
    window.open(
      `https://wa.me/919780575832?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    toast.success("Thank you! Your enquiry is ready to send on WhatsApp.");
    form.reset();
  }

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob top-20 left-[-5rem] size-80 bg-[var(--peach)] opacity-50" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about your"
          highlight="child's progress"
          description="Send an enquiry or reach out directly — you will usually get a reply the same day."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal direction="left">
            <div className="card-premium h-full p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold">Reach us directly</h3>
              <ul className="mt-7 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                      <d.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs tracking-wider text-muted-foreground uppercase">
                        {d.label}
                      </span>
                      <a
                        href={d.href}
                        className="block truncate font-medium transition-colors hover:text-primary"
                      >
                        {d.value}
                      </a>
                    </span>
                  </li>
                ))}
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs tracking-wider text-muted-foreground uppercase">
                      Address
                    </span>
                    <address className="mt-0.5 font-medium not-italic">
                      {site.address.map((a) => (
                        <span key={a} className="block">
                          {a}
                        </span>
                      ))}
                    </address>
                  </span>
                </li>
              </ul>

              <div className="mt-8 rounded-2xl bg-[image:var(--gradient-warm)] p-5">
                <p className="font-display text-sm font-bold">Visiting hours</p>
                <p className="mt-1 text-sm text-foreground/80">
                  Parents are welcome to visit and discuss their child&apos;s requirements. Please
                  call ahead to fix a convenient time.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="card-premium h-full p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold">Admission enquiry</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Fill in a few details and we will continue the conversation on WhatsApp.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field id="parent" label="Parent name" error={errors["parent"]} placeholder="Your full name" />
                <Field id="student" label="Student name" error={errors["student"]} placeholder="Child's full name" />
                <Field id="grade" label="Class" error={errors["grade"]} placeholder="e.g. Class 6" />
                <Field id="phone" label="Phone number" type="tel" error={errors["phone"]} placeholder="+91 00000 00000" />

                <div className="sm:col-span-2">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Message <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={600}
                    placeholder="Subjects, timings, or anything you'd like to share"
                    className="mt-2 rounded-xl"
                  />
                </div>
              </div>

              <Button type="submit" variant="hero" size="pill" className="mt-7 w-full sm:w-auto">
                <Send aria-hidden="true" />
                Send Enquiry
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  error?: string | undefined;
  placeholder?: string | undefined;
  type?: string | undefined;
}) {
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 h-11 rounded-xl"
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}