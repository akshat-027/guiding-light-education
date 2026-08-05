import { MessageCircle, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { site } from "@/lib/site";

export function Cta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-[image:var(--gradient-warm)] px-6 py-16 text-center shadow-[var(--shadow-lift)] sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="blob top-[-4rem] left-[-3rem] size-64 bg-[var(--coral)] opacity-30" />
              <div className="blob right-[-3rem] bottom-[-4rem] size-72 bg-background opacity-50 [animation-delay:-8s]" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
                Give Your Child the Best Learning Experience
              </h2>
              <p className="mx-auto mt-5 max-w-xl leading-relaxed text-foreground/80">
                Seats in each batch are limited so that every student receives proper attention.
                Talk to Mukta today about your child&apos;s class, board and subjects — and take the
                first step together.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button asChild variant="hero" size="pill">
                  <a href={site.phoneHref}>
                    <PhoneCall aria-hidden="true" />
                    Call Now
                  </a>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <a href={site.whatsapp} target="_blank" rel="noreferrer noopener">
                    <MessageCircle aria-hidden="true" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}