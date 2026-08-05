import { motion } from "framer-motion";
import { ArrowRight, BookOpen, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import teacherImg from "@/assets/teacher.jpg";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_-5%,var(--sky)_0%,transparent_55%),radial-gradient(90%_70%_at_-10%_10%,var(--peach-soft)_0%,transparent_60%)]" />
        <div className="blob top-[-6rem] left-[-4rem] size-72 bg-[var(--peach)] opacity-60" />
        <div className="blob top-40 right-[-6rem] size-96 bg-[var(--sky)] opacity-70 [animation-delay:-6s]" />
        <div className="blob bottom-[-8rem] left-1/3 size-80 bg-[var(--coral)] opacity-25 [animation-delay:-12s]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0">
          <motion.span {...fade(0)} className="eyebrow">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {site.years}+ Years of Trusted Teaching
          </motion.span>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl"
          >
            Guiding Young Minds Towards{" "}
            <span className="text-gradient-brand">Academic Excellence</span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            With over {site.years} years of teaching experience, {site.name} provides quality
            coaching from Nursery to Class 10 for all boards and all subjects in a nurturing and
            disciplined learning environment.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href="#contact">
                Admissions Open
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <a href={site.whatsapp} target="_blank" rel="noreferrer noopener">
                <MessageCircle aria-hidden="true" />
                WhatsApp Now
              </a>
            </Button>
          </motion.div>

          <motion.dl
            {...fade(0.4)}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-8"
          >
            {[
              { k: "Nursery–10", v: "All classes" },
              { k: "All Boards", v: "CBSE, ICSE & State" },
              { k: "Small Batches", v: "Personal attention" },
            ].map((s) => (
              <div key={s.k} className="min-w-0">
                <dt className="font-display text-base font-bold sm:text-lg">{s.k}</dt>
                <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[image:var(--gradient-warm)] opacity-70 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-lift)]">
            <img
              src={teacherImg}
              width={1024}
              height={1280}
              alt="Placeholder portrait of Mukta, the teacher at Education Point, seated at her study desk"
              className="aspect-4/5 w-full object-cover"
            />
          </div>

          <div className="surface-glass float-soft absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl p-3.5 shadow-[var(--shadow-soft)] sm:-left-8">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary">
              <BookOpen className="size-5 text-primary" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-sm font-bold">All Subjects</span>
              <span className="block text-xs text-muted-foreground">Concept-first teaching</span>
            </span>
          </div>

          <div className="surface-glass float-soft absolute -top-5 -right-2 flex items-center gap-3 rounded-2xl p-3.5 shadow-[var(--shadow-soft)] [animation-delay:-3s] sm:-right-8">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent">
              <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-sm font-bold">{site.years} Years</span>
              <span className="block text-xs text-muted-foreground">Of teaching experience</span>
            </span>
          </div>
        </motion.div>
      </div>

      <p className="mx-auto mt-16 max-w-7xl px-5 text-center text-xs text-muted-foreground sm:px-8 lg:text-left">
        Note: the photograph above is a placeholder and can be replaced with the teacher&apos;s
        actual image.
      </p>
    </section>
  );
}