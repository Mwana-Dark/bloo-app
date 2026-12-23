import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/site/LegalLayout";
import { LEGAL, SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description: "Règles d'utilisation du site getbloo.fr.",
  alternates: { canonical: "/conditions-generales-utilisation" },
  robots: { index: true, follow: true },
};

const A = "text-ink underline underline-offset-4";

export default function CGU() {
  const domain = SITE_URL.replace("https://", "");
  return (
    <LegalLayout title="Conditions générales d'utilisation" updated="23 décembre 2026">
      <LegalSection title="1. Objet">
        <p>
          Ces conditions encadrent l&apos;utilisation du site {domain}, édité
          par {LEGAL.exploitant} EI ({LEGAL.brand}). En naviguant sur le site,
          vous les acceptez. Les ventes de prestations sont régies par les{" "}
          <Link href="/conditions-generales-de-vente" className={A}>conditions générales de vente</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. Accès au site">
        <p>
          Le site est accessible gratuitement, sans création de compte, à
          tout moment, sauf interruption pour maintenance ou panne. Nous
          faisons notre possible pour qu&apos;il reste disponible, sans
          pouvoir le garantir.
        </p>
      </LegalSection>

      <LegalSection title="3. Formulaire de demande">
        <p>
          Le formulaire sert à nous présenter un besoin professionnel. Vous
          vous engagez à donner des informations exactes et à ne pas
          l&apos;utiliser pour envoyer des messages publicitaires, automatisés
          ou malveillants. Les envois abusifs sont bloqués automatiquement.
          L&apos;envoi d&apos;une demande ne vaut ni commande ni engagement :
          une commande n&apos;existe qu&apos;après signature d&apos;un devis
          et paiement de l&apos;acompte.
        </p>
      </LegalSection>

      <LegalSection title="4. Exemples présentés">
        <p>
          Les démonstrations d&apos;automatisation montrent des systèmes
          construits par BLOO, pour des entreprises inventées.
        </p>
        <p>
          Les pubs montrées sur le site sont des exemples réalisés par BLOO
          avec l&apos;IA, sur des produits et des marques inventés. Toute
          ressemblance avec une marque existante serait fortuite. Elles
          illustrent un savoir-faire et ne constituent ni une offre de ces
          produits, ni une promesse de résultat.
        </p>
      </LegalSection>

      <LegalSection title="5. Propriété intellectuelle">
        <p>
          Textes, visuels, logo, exemples de pubs et code du site
          appartiennent à {LEGAL.brand}, sauf mention contraire. Toute
          reproduction ou réutilisation sans accord écrit est interdite.
        </p>
      </LegalSection>

      <LegalSection title="6. Liens externes">
        <p>
          Le site peut renvoyer vers des services tiers (par exemple Cal.com
          pour la prise de rendez-vous). Nous ne sommes pas responsables de
          leur contenu ni de leurs pratiques.
        </p>
      </LegalSection>

      <LegalSection title="7. Données personnelles et cookies">
        <p>
          Voir la <Link href="/politique-de-confidentialite" className={A}>politique de confidentialité</Link>.
        </p>
      </LegalSection>

      <LegalSection title="8. Modification et droit applicable">
        <p>
          Ces conditions peuvent évoluer ; la version en ligne fait foi.
          Elles sont soumises au droit français. Contact :{" "}
          <a href={`mailto:${LEGAL.email}`} className={A}>{LEGAL.email}</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
