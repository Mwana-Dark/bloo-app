import type { Metadata } from "next";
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

const TITLE = "Pubs vidéo et images faites avec l'IA · BLOO";
const DESCRIPTION =
  "Studio de pubs IA pour les marques e-commerce : vidéos 9:16 et 4:5, 3 accroches par vidéo, images publicitaires. Pub test à 290 €, puis de nouvelles créas chaque mois.";
const PARTAGE = "Des pubs qui arrêtent le pouce · BLOO";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "pub IA",
    "publicité vidéo IA",
    "créas Meta Ads",
    "pub TikTok",
    "UGC IA",
    "agence créative e-commerce",
    "marque blanche pubs",
  ],
  alternates: { canonical: "/pubs" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_URL}/pubs`,
    siteName: "BLOO",
    title: PARTAGE,
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BLOO, des pubs qui arrêtent le pouce : exemples de pubs IA pour une basket, une boisson et un parfum." }],
  },
  twitter: { card: "summary_large_image", title: PARTAGE, description: DESCRIPTION, images: ["/og.png"] },
};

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

export default function Pubs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar pubs />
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
      <Footer pubs />
      <MobileCta />
    </>
  );
}
