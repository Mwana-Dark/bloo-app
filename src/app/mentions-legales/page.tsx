import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
  ToComplete,
} from "@/components/site/LegalLayout";
import { LEGAL, SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site BLOO.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales" updated="26 août 2026">
      <LegalSection title="Éditeur du site">
        <p>
          Le site {SITE_URL.replace("https://", "")} est édité par{" "}
          <strong className="text-ink">{LEGAL.brand}</strong>,{" "}
          {LEGAL.status.toLowerCase()}.
        </p>
        <ul className="flex list-none flex-col gap-2">
          <li>SIREN : {LEGAL.siren}</li>
          <li>Code APE : {LEGAL.ape}</li>
          <li>
            Adresse du siège : <ToComplete>adresse complète du siège</ToComplete>
          </li>
          <li>
            Directeur de la publication :{" "}
            <ToComplete>nom et prénom de l&apos;exploitant</ToComplete>
          </li>
          <li>
            Contact :{" "}
            <a href={`mailto:${LEGAL.email}`} className="text-ink underline underline-offset-4">
              {LEGAL.email}
            </a>
          </li>
        </ul>
        <p>
          En qualité de micro-entrepreneur, l&apos;éditeur bénéficie de la
          franchise en base de TVA (article 293 B du Code général des impôts) :
          TVA non applicable, sauf évolution du régime.{" "}
          <ToComplete>confirmer le régime de TVA en vigueur</ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>
          Le site est hébergé par{" "}
          <ToComplete>
            nom de l&apos;hébergeur, raison sociale, adresse et téléphone
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des éléments du site (textes, visuels, logo, charte
          graphique, code) est la propriété exclusive de {LEGAL.brand}, sauf
          mention contraire. Toute reproduction, représentation ou adaptation,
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
