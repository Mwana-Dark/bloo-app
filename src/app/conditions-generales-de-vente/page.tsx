import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection, ToComplete } from "@/components/site/LegalLayout";
import { LEGAL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions de vente des automatisations BLOO : formules, paiement, corrections, propriété, données, suivi mensuel.",
  alternates: { canonical: "/conditions-generales-de-vente" },
  robots: { index: true, follow: true },
};

const A = "text-ink underline underline-offset-4";
const UL = "flex list-disc flex-col gap-2 pl-5";
const B = "text-ink";

/* Automatisation (offre principale depuis le 22/12/2026). Les pubs ont
   leurs propres conditions : /conditions-pubs. Tout engagement écrit ici
   doit rester identique à celui de l'accueil (public/accueil/index.html). */
export default function CGV() {
  return (
    <LegalLayout title="Conditions générales de vente" updated="23 décembre 2026">
      <LegalSection title="1. Qui et pour qui">
        <p>
          Prestataire : {LEGAL.exploitant} EI, nom commercial {LEGAL.brand}, SIREN {LEGAL.siren}, adresse :{" "}
          {LEGAL.adresse.startsWith("[") ? <ToComplete>adresse professionnelle publiable</ToComplete> : LEGAL.adresse}
          , e-mail : {LEGAL.email}.
        </p>
        <p>
          Ces conditions concernent les automatisations vendues à des clients professionnels. Le devis signé et ces
          conditions forment le contrat. En cas d&apos;écart, le devis l&apos;emporte. Les pubs faites avec l&apos;IA
          ont leurs propres <Link href="/conditions-pubs" className={A}>conditions</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. Les formules">
        <ul className={UL}>
          <li><strong className={B}>1 tâche, 190 €</strong> : une tâche automatisée, avec 2 ou 3 outils du client reliés.</li>
          <li><strong className={B}>3 tâches qui s&apos;enchaînent, 490 €</strong> : trois tâches qui se déclenchent l&apos;une l&apos;autre, et un tableau de suivi.</li>
          <li><strong className={B}>Un assistant complet, dès 990 €</strong> : un agent IA qui répond aux clients, ou un ensemble de tâches plus large. Le prix exact est écrit dans le devis et ne change plus.</li>
          <li><strong className={B}>Le suivi, 99 € par mois</strong>, facultatif : surveillance, réparation et une petite amélioration par mois.</li>
        </ul>
        <p>
          Toujours compris : l&apos;installation sur les comptes du client, une vidéo de prise en main, une alerte en
          cas de blocage et 14 jours de corrections.
        </p>
        <p>Montants nets. {LEGAL.tva}.</p>
      </LegalSection>

      <LegalSection title="3. Le plan gratuit et la commande">
        <p>
          Le plan envoyé après une demande est gratuit et n&apos;engage à rien. La commande est ferme quand le devis
          est signé et l&apos;acompte reçu. Rien n&apos;est construit avant l&apos;acompte.
        </p>
      </LegalSection>

      <LegalSection title="4. Le paiement">
        <ul className={UL}>
          <li>Acompte de 40 % à la commande, solde de 60 % à la livraison.</li>
          <li>Suivi : une facture par mois.</li>
          <li>Paiement par virement, à réception de la facture.</li>
          <li>Retard : pénalités au taux de 3 fois le taux d&apos;intérêt légal, et indemnité forfaitaire de 40 € pour frais de recouvrement. Pas d&apos;escompte.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Ce qui n'est pas compris">
        <ul className={UL}>
          <li>Les abonnements et consommations des outils (n8n, IA, boutique en ligne, téléphonie…). Le client les paie directement. Leur coût est estimé avant la commande.</li>
          <li>Une tâche ou un outil ajouté après la signature : nouveau devis.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Ce que le client fournit">
        <ul className={UL}>
          <li>Les accès nécessaires à ses outils. Il colle lui-même ses clés et peut retirer ces accès à tout moment.</li>
          <li>Ses tarifs, ses règles et des exemples réels pour les essais. Il garantit qu&apos;ils sont exacts.</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. La livraison et les corrections">
        <ul className={UL}>
          <li>L&apos;automatisation est essayée sur les cas du client avant sa mise en route.</li>
          <li>Pendant 14 jours après la livraison, tout ce qui ne fait pas ce qui est écrit dans le devis est corrigé sans frais.</li>
          <li>Une nouvelle fonction est une nouvelle demande.</li>
          <li>Après ces 14 jours, une panne ou le changement d&apos;un outil extérieur est pris en charge par le suivi, ou sur devis.</li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Les délais">
        <p>
          Le délai est écrit dans le devis. Il court à partir de l&apos;acompte et de la réception des accès et des
          éléments du client. Aucun autre délai n&apos;est promis.
        </p>
      </LegalSection>

      <LegalSection title="9. L'intelligence artificielle">
        <ul className={UL}>
          <li>Une IA peut se tromper. L&apos;agent répond à partir des tarifs, des règles et de l&apos;agenda du client, et lui passe la main quand il a un doute.</li>
          <li>Au début, les réponses sont relues par le client. Il décide quand l&apos;agent peut répondre seul, et peut tout mettre en pause.</li>
          <li>Quand l&apos;agent répond seul, il dit qu&apos;il est une IA dès le premier message.</li>
          <li>Le client reste responsable des messages envoyés en son nom et des décisions qu&apos;il prend.</li>
        </ul>
      </LegalSection>

      <LegalSection title="10. La propriété">
        <ul className={UL}>
          <li>Après paiement complet, les automatisations livrées et leur documentation appartiennent au client.</li>
          <li>BLOO garde son savoir-faire et ses modules génériques, qu&apos;il peut réutiliser.</li>
          <li>Les outils tiers restent soumis à leurs propres licences.</li>
        </ul>
      </LegalSection>

      <LegalSection title="11. Les données personnelles">
        <p>
          Le client reste responsable des données de ses propres clients. BLOO n&apos;y accède que pour la prestation
          et sur ses instructions. Dans ce cas, un accord de sous-traitance (article 28 du RGPD) est signé avec le
          devis. Si une IA lit des messages, le client sait laquelle et ce qu&apos;elle reçoit avant de commander.
        </p>
      </LegalSection>

      <LegalSection title="12. Le suivi mensuel">
        <ul className={UL}>
          <li>Sans engagement : le client arrête quand il veut, par e-mail. Le mois commencé est dû.</li>
          <li>Sans suivi, l&apos;automatisation continue de tourner et reste au client.</li>
        </ul>
      </LegalSection>

      <LegalSection title="13. Les résultats">
        <p>
          BLOO s&apos;engage sur ce qui est écrit dans le devis, pas sur un gain de temps ou d&apos;argent. Le calcul
          proposé sur le site est un repère fait avec les chiffres du visiteur.
        </p>
      </LegalSection>

      <LegalSection title="14. La discrétion">
        <p>
          Les informations du client restent confidentielles. BLOO ne montre jamais le système d&apos;un client sans
          son accord écrit.
        </p>
      </LegalSection>

      <LegalSection title="15. La responsabilité et les litiges">
        <p>La responsabilité de BLOO est limitée au montant payé pour la prestation en cause.</p>
        <p>
          Droit français. On cherche d&apos;abord un accord à l&apos;amiable. À défaut, le tribunal compétent est celui
          du domicile professionnel du prestataire.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
