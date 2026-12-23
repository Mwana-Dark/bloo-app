import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection, ToComplete } from "@/components/site/LegalLayout";
import { LEGAL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Conditions de vente des pubs",
  description:
    "Conditions de vente des pubs vidéo et images faites avec l'IA par BLOO : formules, paiement, retouches, droits, garantie.",
  alternates: { canonical: "/conditions-pubs" },
  robots: { index: true, follow: true },
};

/* Texte repris des « Conditions des pubs BLOO » du 30/11/2026
   (COMMERCIAL/PUBS-IA/CONDITIONS-PUBS-IA.txt), jointes à chaque devis.
   Toute modification se fait d'abord dans ce document. */
export default function ConditionsPubs() {
  return (
    <LegalLayout title="Conditions de vente des pubs" updated="6 décembre 2026 (conditions du 30 novembre 2026)">
      <LegalSection title="1. Qui et pour qui">
        <p>
          Prestataire : {LEGAL.exploitant} EI, nom commercial {LEGAL.brand},
          SIREN {LEGAL.siren}, adresse :{" "}
          {LEGAL.adresse.startsWith("[") ? <ToComplete>adresse professionnelle publiable</ToComplete> : LEGAL.adresse}
          , e-mail : {LEGAL.email}.
        </p>
        <p>
          Ces conditions s&apos;appliquent aux clients professionnels :
          marques et agences. Le devis signé et ces conditions forment le
          contrat. En cas d&apos;écart, le devis l&apos;emporte.
        </p>
      </LegalSection>

      <LegalSection title="2. Les formules">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li><strong className="text-ink">Pub test, 190 €</strong> : 1 vidéo de 15 s en 2 formats (9:16 et 4:5), 3 accroches, sous-titres, 2 images, 2 séries de retouches.</li>
          <li><strong className="text-ink">Croissance, 690 € par mois</strong>, sans engagement : 4 vidéos × 3 accroches = 12 variantes, 8 images. Droits de diffusion payante inclus. Renouvelées chaque mois d&apos;après vos pubs.</li>
          <li><strong className="text-ink">Studio, 1 290 € par mois</strong>, sans engagement : 8 vidéos (24 variantes), 16 images, un point mensuel sur vos résultats, priorité.</li>
          <li><strong className="text-ink">Agences en marque blanche</strong> : −25 % sur Croissance et Studio. Livrables sans signature BLOO. L&apos;agence revend au prix qu&apos;elle veut.</li>
        </ul>
        <p>Une « variante » est la même vidéo avec une autre accroche (un début différent).</p>
        <p>La Pub test est déduite du 1er mois si Croissance ou Studio est signé dans les 30 jours après sa livraison.</p>
        <p>Montants nets. {LEGAL.tva}.</p>
      </LegalSection>

      <LegalSection title="3. La commande">
        <p>La commande est ferme quand le devis est signé et l&apos;acompte reçu. Rien n&apos;est produit avant l&apos;acompte.</p>
      </LegalSection>

      <LegalSection title="4. Le paiement">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Acompte de 40 % à la signature, solde de 60 % à la livraison.</li>
          <li>Abonnement : 40 % au début de chaque mois, 60 % à la livraison du mois.</li>
          <li>Paiement par virement, à réception de la facture.</li>
          <li>Retard : pénalités au taux de 3 fois le taux d&apos;intérêt légal, et indemnité forfaitaire de 40 € pour frais de recouvrement. Pas d&apos;escompte.</li>
          <li>Facture impayée : la production suivante est suspendue jusqu&apos;au paiement.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Le filigrane">
        <p>
          Tout livrable porte un filigrane BLOO jusqu&apos;au paiement du
          solde. Les fichiers sans filigrane sont envoyés une fois le solde
          reçu. Agences en marque blanche : filigrane « APERÇU » sans le nom
          BLOO, pour pouvoir montrer le travail à leur client.
        </p>
      </LegalSection>

      <LegalSection title="6. Ce que le client fournit">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Logo, photos des produits, adresse du site, couleurs, ce qu&apos;on a le droit de dire sur le produit.</li>
          <li>Le client garantit qu&apos;il a les droits sur tout ce qu&apos;il fournit.</li>
          <li>Le client garantit que ses affirmations sont vraies (prix, effets, délais de livraison, avis).</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. La production avec l'IA">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Les vidéos et images sont faites avec des outils d&apos;IA générative, à partir des éléments du client.</li>
          <li>Les personnes à l&apos;écran sont créées par l&apos;IA. Aucune ne reproduit une personne réelle, sauf accord écrit de cette personne.</li>
          <li>Pas d&apos;imitation d&apos;une célébrité, d&apos;une marque ou d&apos;une œuvre connue.</li>
          <li>Le client sait que le contenu est fait avec l&apos;IA. Si une plateforme exige une mention « contenu IA », c&apos;est lui qui la coche à la publication.</li>
          <li>Le coût des outils d&apos;IA est compris dans le prix.</li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Validation et retouches">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Retouches : 2 séries pour la Pub test, 1 série par mois pour les abonnements. Chaque série est demandée en une seule fois.</li>
          <li>Une retouche corrige ce qui a été livré. Un nouveau concept est une nouvelle demande.</li>
          <li>Sans retour sous 7 jours ouvrés, la livraison est considérée comme acceptée.</li>
          <li>
            Garantie de la Pub test : si, après les retouches, la
            deuxième version ne convient toujours pas, le client ne paie pas
            le solde. L&apos;acompte reste acquis (il couvre le travail
            engagé) et les fichiers sans filigrane ne sont pas livrés.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="9. Les délais">
        <p>
          Le délai est écrit dans le devis. Il court à partir de
          l&apos;acompte et de la réception de tous les éléments du client.
          Aucun autre délai n&apos;est promis.
        </p>
      </LegalSection>

      <LegalSection title="10. Les droits">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Après paiement complet, le client peut utiliser les fichiers livrés pour sa publicité : réseaux sociaux, site, pubs payantes.</li>
          <li>La diffusion payante est incluse dans toutes les formules, Pub test comprise.</li>
          <li>Durée et territoire : sans limite de durée, dans le monde entier, pour la communication de la marque du client.</li>
          <li>BLOO garde ses méthodes, ses consignes de création (prompts) et ses fichiers de travail.</li>
          <li>Une image faite avec l&apos;IA peut ne pas être protégée par le droit d&apos;auteur. BLOO cède les droits qu&apos;il détient, sans garantir une exclusivité que la loi ne donne pas.</li>
        </ul>
      </LegalSection>

      <LegalSection title="11. Les résultats">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>BLOO crée les pubs. Il ne gère ni le compte publicitaire ni le budget du client, sauf accord écrit.</li>
          <li>Aucun résultat n&apos;est garanti : ventes, clics, coût par achat.</li>
          <li>Le client est l&apos;annonceur. Il reste responsable du respect des règles de Meta et des autres plateformes.</li>
        </ul>
      </LegalSection>

      <LegalSection title="12. La discrétion">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>BLOO ne montre jamais les pubs d&apos;un client dans son portfolio sans son accord écrit.</li>
          <li>Pour une agence en marque blanche : jamais, sauf accord écrit de l&apos;agence.</li>
          <li>Les informations du client restent confidentielles.</li>
        </ul>
      </LegalSection>

      <LegalSection title="13. La durée et l'arrêt de l'abonnement">
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>Croissance et Studio : sans engagement, mois par mois. Arrêt possible à tout moment, avec 15 jours de préavis.</li>
          <li>Arrêt avant la fin d&apos;un mois : le mois commencé est dû.</li>
        </ul>
      </LegalSection>

      <LegalSection title="14. La responsabilité">
        <p>La responsabilité de BLOO est limitée au montant payé pour la prestation en cause.</p>
      </LegalSection>

      <LegalSection title="15. Les litiges">
        <p>
          Droit français. On cherche d&apos;abord un accord à l&apos;amiable. À
          défaut, le tribunal compétent est celui du domicile professionnel du
          prestataire.
        </p>
      </LegalSection>

      <LegalSection title="16. Pages et sites internet (option)">
        <p>
          Les projets de page de vente ou de site internet sont réalisés sur
          devis. Leurs conditions particulières (contenu, délais, propriété,
          maintenance) sont jointes au devis et l&apos;emportent sur le
          présent document pour ce type de projet.
        </p>
        <p>
          Voir aussi les <Link href="/conditions-generales-utilisation" className="text-ink underline underline-offset-4">conditions d&apos;utilisation du site</Link>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
