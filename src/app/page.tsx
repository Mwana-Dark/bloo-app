import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Ticker } from "@/components/site/Ticker";
import { Problem } from "@/components/site/Problem";
import { Examples } from "@/components/site/Examples";
import { Hooks } from "@/components/site/Hooks";
import { Method } from "@/components/site/Method";
import { Offers } from "@/components/site/Offers";
import { Agencies } from "@/components/site/Agencies";
import { SiteOption } from "@/components/site/SiteOption";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { MobileCta } from "@/components/site/MobileCta";
import { FAQ, OFFERS } from "@/lib/offers";
import { SITE_URL } from "@/lib/data";

/* Données structurées de la page : offres (prix publics) et FAQ. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pubs vidéo et images faites avec l'IA",
    provider: { "@type": "Organization", name: "BLOO", url: SITE_URL },
    areaServed: "FR",
    offers: OFFERS.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: o.price,
      priceCurrency: "EUR",
      url: `${SITE_URL}/demarrer?offre=${o.id}`,
      description: o.includes.join(", "),
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main id="contenu">
        <Hero />
        <Ticker />
        <Problem />
        <Examples />
        <Hooks />
        <Method />
        <Offers />
        <Agencies />
        <SiteOption />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
