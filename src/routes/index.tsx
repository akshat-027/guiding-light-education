import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Trust } from "@/components/site/trust";
import { About } from "@/components/site/about";
import { WhyUs } from "@/components/site/why-us";
import { Classes } from "@/components/site/classes";
import { Approach } from "@/components/site/approach";
import { Faq, faqs } from "@/components/site/faq";
import { Marquee } from "@/components/site/marquee";
import { Aurora } from "@/components/site/aurora";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Cta } from "@/components/site/cta";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";
import { site } from "@/lib/site";

const title = "Education Point — Coaching from Nursery to Class 10 | 22 Yrs";
const description =
  "Education Point by Mukta: 22 years of experienced coaching for Nursery to Class 10 in all subjects, with small batches and personal attention.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: site.name,
          description,
          founder: { "@type": "Person", name: "Mukta", jobTitle: "Teacher" },
          telephone: site.phone,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.addressLine,
            addressCountry: "IN",
          },
          areaServed: "Bishan Nagar",
          knowsAbout: ["Nursery to Class 10 tuition", "All subjects", "Concept-first teaching"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-background">
      <Aurora />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <About />
        <Marquee />
        <WhyUs />
        <Classes />
        <Approach />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
