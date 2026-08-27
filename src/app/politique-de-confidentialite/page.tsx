import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";
import { LEGAL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site BLOO.",
  alternates: { canonical: "/politique-de-confidentialite" },
  robots: { index: false, follow: true },
};

export default function PolitiqueDeConfidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité" updated="26 août 2026">
      <LegalSection title="En résumé">
        <p>
          Le site {LEGAL.brand} ne comporte ni formulaire, ni compte
          utilisateur, ni outil de suivi publicitaire. La seule donnée
          personnelle que nous traitons est celle que vous choisissez de nous
          transmettre en nous écrivant par email.
        </p>
      </LegalSection>

      <LegalSection title="Responsable du traitement">
        <p>
          {LEGAL.brand}, {LEGAL.status.toLowerCase()}, SIREN {LEGAL.siren}.
          Contact :{" "}
          <a href={`mailto:${LEGAL.email}`} className="text-ink underline underline-offset-4">
            {LEGAL.email}
          </a>
        </p>
      </LegalSection>

      <LegalSection title="Données collectées">
        <p>
          Lorsque vous nous contactez à l&apos;adresse {LEGAL.email}, nous
          recevons les informations contenues dans votre message : adresse
          email, nom éventuel et contenu de votre demande.
        </p>
        <p>
          Ces données sont utilisées uniquement pour répondre à votre demande et
          assurer le suivi de nos échanges (base légale : mesures
          précontractuelles et intérêt légitime, article 6 du RGPD).
        </p>
      </LegalSection>

      <LegalSection title="Durée de conservation">
        <p>
          Les échanges par email sont conservés pendant la durée nécessaire au
          traitement de la demande, puis au maximum trois ans après le dernier
          contact, sauf obligation légale de conservation plus longue (par
          exemple en cas de relation contractuelle).
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Le site ne dépose aucun cookie de mesure d&apos;audience ni de
          publicité. Seuls des éléments techniques strictement nécessaires au
          fonctionnement du site peuvent être stockés par votre navigateur. Si
          un outil de mesure d&apos;audience venait à être installé, cette page
          serait mise à jour et votre consentement serait recueilli au
          préalable lorsque la réglementation l&apos;exige.
        </p>
      </LegalSection>

      <LegalSection title="Partage des données">
        <p>
          Vos données ne sont ni vendues, ni louées, ni transmises à des tiers à
          des fins commerciales. Elles peuvent transiter par nos prestataires
          techniques (hébergement du site, messagerie) dans la seule mesure
          nécessaire au fonctionnement du service.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Conformément au RGPD et à la loi Informatique et Libertés, vous
          disposez d&apos;un droit d&apos;accès, de rectification,
          d&apos;effacement, de limitation, d&apos;opposition et de portabilité
          sur vos données. Pour l&apos;exercer, écrivez-nous à{" "}
          <a href={`mailto:${LEGAL.email}`} className="text-ink underline underline-offset-4">
            {LEGAL.email}
          </a>
          .
        </p>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne sont
          pas respectés, vous pouvez adresser une réclamation à la CNIL
          (cnil.fr).
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
