import type { Metadata } from "next";
import {
  LegalLayout,
  LegalSection,
  ToComplete,
} from "@/components/site/LegalLayout";
import { LEGAL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente de BLOO.",
  alternates: { canonical: "/conditions-generales-de-vente" },
  robots: { index: false, follow: true },
};

/*  Structure d'accueil des CGV : la page, sa route, son entrée de
    sitemap et son lien de pied de page existent, le contenu juridique
    reste à rédiger. Les titres ci-dessous suivent les rubriques
    attendues pour une prestation de services avec acompte, à faire
    valider avant mise en ligne. */
export default function ConditionsGeneralesDeVente() {
  return (
    <LegalLayout title="Conditions générales de vente" updated="à définir">
      <LegalSection title="Avant publication">
        <p>
          <ToComplete>
            rédaction complète des CGV, à faire valider par un professionnel du
            droit avant toute mise en ligne
          </ToComplete>
        </p>
        <p>
          Cette page est en place pour recevoir les conditions générales de
          vente de {LEGAL.brand}. Les rubriques ci-dessous correspondent aux
          mentions attendues pour une prestation de services facturée avec
          acompte.
        </p>
      </LegalSection>

      <LegalSection title="Objet et champ d&apos;application">
        <p>
          <ToComplete>prestations couvertes et périmètre contractuel</ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Devis, commande et périmètre">
        <p>
          <ToComplete>
            valeur des prix de départ affichés, contenu du devis, validité,
            modalités d&apos;acceptation
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Prix et modalités de paiement">
        <p>
          <ToComplete>
            acompte à la commande et solde à la livraison, moyens de paiement,
            pénalités de retard et indemnité forfaitaire de recouvrement
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Délais et obligations des parties">
        <p>
          <ToComplete>
            délais de réalisation, éléments à fournir par le client, cycles de
            modifications inclus
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Livraison et recette">
        <p>
          <ToComplete>modalités de livraison, validation, réserves</ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          <ToComplete>
            cession des droits sur les livrables, sort des éléments tiers et des
            licences
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Droit de rétractation">
        <p>
          <ToComplete>
            applicabilité selon la qualité du client, professionnel ou
            consommateur
          </ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité et résiliation">
        <p>
          <ToComplete>limitation de responsabilité, conditions de résiliation</ToComplete>
        </p>
      </LegalSection>

      <LegalSection title="Droit applicable et litiges">
        <p>
          <ToComplete>
            droit applicable, médiation de la consommation, juridiction
            compétente
          </ToComplete>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
