import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
  ToComplete,
} from "@/components/site/LegalLayout";
import { HEBERGEUR, LEGAL, SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site BLOO.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales" updated="23 décembre 2026">
      <LegalSection title="Éditeur du site">
        <p>
          Le site {SITE_URL.replace("https://", "")} est édité par{" "}
          <strong className="text-ink">{LEGAL.exploitant}</strong>,
          entrepreneur individuel (EI), sous le nom commercial{" "}
          <strong className="text-ink">{LEGAL.brand}</strong>.
        </p>
        <ul className="flex list-none flex-col gap-2">
          <li>SIREN : {LEGAL.siren} · SIRET : {LEGAL.siret}</li>
          <li>Immatriculation : {LEGAL.immatriculation}</li>
          <li>Code APE : {LEGAL.ape}</li>
          <li>
            Adresse de l&apos;établissement :{" "}
            {LEGAL.adresse.startsWith("[") ? (
              <ToComplete>adresse professionnelle publiable</ToComplete>
            ) : (
              LEGAL.adresse
            )}
          </li>
          <li>Directeur de la publication : {LEGAL.directeurPublication}</li>
          <li>
            Contact :{" "}
            <a href={`mailto:${LEGAL.email}`} className="text-ink underline underline-offset-4">
              {LEGAL.email}
            </a>
          </li>
        </ul>
        <p>
          En qualité de micro-entrepreneur, l&apos;éditeur bénéficie de la
          franchise en base de TVA : {LEGAL.tva}.
        </p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>
          Le site est hébergé par {HEBERGEUR.raisonSociale},{" "}
          {HEBERGEUR.forme}, immatriculée sous le numéro{" "}
          {HEBERGEUR.immatriculation}, {HEBERGEUR.adresse}. Site :{" "}
          <a href={HEBERGEUR.site} className="text-ink underline underline-offset-4">
            {HEBERGEUR.site.replace("https://", "")}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des éléments du site (textes, visuels, logo, charte
          graphique, exemples de pubs, code) est la propriété exclusive de{" "}
          {LEGAL.brand}, sauf mention contraire. Les exemples de pubs sont
          réalisés avec l&apos;IA sur des produits et des marques inventés. Les
          entreprises des démonstrations sont inventées. Toute reproduction, représentation ou adaptation,
          totale ou partielle, sans autorisation écrite préalable est interdite.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité">
        <p>
          {LEGAL.brand} s&apos;efforce de maintenir des informations exactes et à
          jour, sans pouvoir garantir l&apos;exactitude, la complétude ou
          l&apos;actualité de l&apos;ensemble des contenus. L&apos;utilisation des
          informations du site se fait sous la seule responsabilité du visiteur.
        </p>
      </LegalSection>

      <LegalSection title="Nous contacter">
        <p>
          Pour toute question relative au site ou à ses contenus :{" "}
          <a href={`mailto:${LEGAL.email}`} className="text-ink underline underline-offset-4">
            {LEGAL.email}
          </a>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
