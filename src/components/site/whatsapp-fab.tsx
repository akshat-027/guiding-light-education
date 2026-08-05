import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat with Education Point on WhatsApp"
      className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-[image:var(--gradient-brand)] text-primary-foreground shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-110 sm:right-8 sm:bottom-8"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-[var(--coral)] opacity-25"
      />
    </a>
  );
}